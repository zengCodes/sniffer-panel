"""
从 public/logo/logo-master.png 生成 favicon 系列与面板内嵌图标。

母版是"深色圆角底板 + 坤哥吉祥物"的应用图标(由 AI 按系统配色重绘,圆角外透明),
这里只做确定性缩放,不做任何重绘;母版更换后重新跑一遍即可同步全部尺寸。

用法:python scripts/make-logo-assets.py
"""
from __future__ import annotations

from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
LOGO_DIR = ROOT / "public" / "logo"
MASTER = LOGO_DIR / "logo-master.png"

# (输出路径, 边长 px)。favicon 供脚本管理器 / 扩展 manifest / GitHub 展示;src/assets 下的 64px 供面板内嵌(会被打成 base64)。
OUTPUTS: list[tuple[Path, int]] = [
    (LOGO_DIR / "favicon-128.png", 128),
    (LOGO_DIR / "favicon-48.png", 48),
    (LOGO_DIR / "favicon-64.png", 64),
    (LOGO_DIR / "favicon-32.png", 32),
    (LOGO_DIR / "favicon-16.png", 16),
    (ROOT / "src" / "assets" / "logo-64.png", 64),
]


def main() -> None:
    master = Image.open(MASTER).convert("RGBA")
    if master.size[0] != master.size[1]:
        raise SystemExit(f"母版必须是正方形,当前 {master.size}")
    if master.getpixel((0, 0))[3] != 0:
        raise SystemExit("母版左上角应为透明(圆角底板),请检查 logo-master.png")

    for path, size in OUTPUTS:
        path.parent.mkdir(parents=True, exist_ok=True)
        img = master.resize((size, size), Image.LANCZOS)
        img.save(path, optimize=True)
        print(f"{path.relative_to(ROOT)}  {size}x{size}  {path.stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
