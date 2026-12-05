/**
 * PostCSS 插件:把面板样式里的 rem 折算成 px(基准 16px)。
 *
 * 为什么必须折算:面板挂在第三方页面的 Shadow DOM 里。Shadow DOM 能挡住"继承"来的字号
 * (`all:initial` 已经把宿主重置成固定字号),但 `rem` 永远相对**文档根元素 `<html>` 的字号**
 * 解析,这条链路不在 Shadow 边界的管辖范围内。宿主站点只要动一下根字号——`html{font-size:62.5%}`
 * 是重灾区,响应式根字号方案、移动端 text-size-adjust 同理——面板里所有 rem 尺寸(字号、间距、
 * 圆角、断点)就会整体缩放,表现为"面板字体被网站覆盖了"。
 *
 * Tailwind 的默认刻度全是 rem(`--spacing: .25rem`、`--text-sm: .875rem` …),所以折算放在
 * 构建期的 CSS 管线里做一次,面板内所有长度单位都变成 px,尺寸只由面板自身决定。
 * 代价:面板不再跟随用户浏览器的"默认字号"偏好(设计工具类浮层普遍如此取舍)。
 */

/** 数值 + rem;前后不紧邻标识符字符,避免误伤 `--a-rem`、`1rem-x` 这类名字 */
const REM_UNIT = /(?<![\w.$#-])(-?(?:\d+\.?\d*|\.\d+))rem(?![\w-])/g;

/**
 * 只看用到的字段,避免为构建配置再引入一份 postcss 的类型依赖;
 * 结构上仍与 postcss 的 `Plugin` 兼容。
 */
interface CssValueNode {
  prop?: string;
  value?: string;
  params?: string;
}
interface CssRoot {
  walkDecls(cb: (decl: CssValueNode) => void): void;
  walkAtRules(cb: (at: CssValueNode) => void): void;
}

export interface RemToPxOptions {
  /** rem 折算基准(px),默认 16 = 浏览器默认根字号 */
  base?: number;
}

export function remToPx({ base = 16 }: RemToPxOptions = {}) {
  const toPx = (value: string): string =>
    value.replace(REM_UNIT, (_, n: string) => `${Number((Number(n) * base).toFixed(4))}px`);

  return {
    postcssPlugin: 'sniffer-panel-rem-to-px',
    Once(root: CssRoot): void {
      root.walkDecls((decl) => {
        const value = decl.value;
        // content / url() 里是字符串字面量,不是长度,不参与折算
        if (decl.prop === 'content' || !value?.includes('rem') || value.includes('url(')) return;
        decl.value = toPx(value);
      });
      // 断点等 at-rule 参数同样跟着根字号走,一并折算
      root.walkAtRules((at) => {
        const params = at.params;
        if (params?.includes('rem')) at.params = toPx(params);
      });
    },
  };
}
