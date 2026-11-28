"""
从 public/logo/logo-icon-source.jpg 生成透明底 LOGO 与 favicon 系列。

源图是纯白底扁平插画，这里用"确定性去底"：只把与画布边缘连通的近白像素置为透明，
脸部等内部的白色不受影响；再对边缘做一圈颜色去污，避免深色背景上出现白边。

用法：python scripts/make-logo-assets.py
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
LOGO_DIR = ROOT / "public" / "logo"
SOURCE = LOGO_DIR / "logo-icon-source.jpg"

WHITE_THRESHOLD = 228   # 三通道都高于此值视为"近白"
EDGE_BLUR = 0.8          # 边缘羽化半径（px）
PADDING_RATIO = 0.04     # 裁切后四周留白比例

# 造型是开放式下巴（脸部白色天然与背景连通），泛洪前先在这些线段上"封口"，
# 坐标基于 1536×1536 源图；线段只落在篮球上，不改变可见画面。
SEAL_LINES: list[tuple[int, int, int, int]] = [(605, 970, 885, 965)]
SEAL_WIDTH = 6

OUTPUTS: list[tuple[str, int]] = [
    ("logo-icon.png", 512),
    ("favicon-128.png", 128),
    ("favicon-64.png", 64),
    ("favicon-32.png", 32),
    ("favicon-16.png", 16),
]


def dilate(mask: np.ndarray) -> np.ndarray:
    """4 邻域膨胀一格。"""
    out = mask.copy()
    out[1:, :] |= mask[:-1, :]
    out[:-1, :] |= mask[1:, :]
    out[:, 1:] |= mask[:, :-1]
    out[:, :-1] |= mask[:, 1:]
    return out


def remove_white_background(rgb: np.ndarray) -> np.ndarray:
    h, w, _ = rgb.shape
    near_white = rgb.min(axis=2) > WHITE_THRESHOLD

    seal = Image.new("L", (w, h), 0)
    draw = ImageDraw.Draw(seal)
    for x0, y0, x1, y1 in SEAL_LINES:
        draw.line([(x0, y0), (x1, y1)], fill=255, width=SEAL_WIDTH)
    near_white &= np.asarray(seal) == 0

    seed = np.zeros_like(near_white)
    seed[0, :] = seed[-1, :] = seed[:, 0] = seed[:, -1] = True
    mask = seed & near_white

    # 从边缘向内泛洪，只在近白像素内扩张
    while True:
        grown = dilate(mask) & near_white
        if np.array_equal(grown, mask):
            break
        mask = grown

    alpha = np.where(mask, 0, 255).astype(np.uint8)
    return alpha


def decontaminate(rgb: np.ndarray, alpha: np.ndarray) -> np.ndarray:
    """对半透明边缘像素去掉混入的白色，避免深色背景上出现白边。"""
    a = alpha.astype(np.float32) / 255.0
    edge = (a > 0.02) & (a < 0.98)
    if not edge.any():
        return rgb
    c = rgb.astype(np.float32)
    ae = a[edge][:, None]
    c[edge] = np.clip((c[edge] - (1.0 - ae) * 255.0) / np.maximum(ae, 1e-3), 0, 255)
    return c.astype(np.uint8)


def crop_to_content(img: Image.Image) -> Image.Image:
    a = np.asarray(img)[..., 3]
    ys, xs = np.where(a > 0)
    y0, y1, x0, x1 = ys.min(), ys.max(), xs.min(), xs.max()
    h, w = img.size
    side = min(max(y1 - y0 + 1, x1 - x0 + 1) + int(round(max(y1 - y0 + 1, x1 - x0 + 1) * PADDING_RATIO)) * 2, h, w)
    cy, cx = (y0 + y1) // 2, (x0 + x1) // 2
    left = min(max(cx - side // 2, 0), w - side)
    top = min(max(cy - side // 2, 0), h - side)
    return img.crop((left, top, left + side, top + side))


def main() -> None:
    src = Image.open(SOURCE).convert("RGB")
    rgb = np.asarray(src)
    alpha = remove_white_background(rgb)

    # 边缘羽化
    alpha_img = Image.fromarray(alpha, "L").filter(ImageFilter.GaussianBlur(EDGE_BLUR))
    alpha = np.asarray(alpha_img)
    rgb = decontaminate(rgb, alpha)

    rgba = np.dstack([rgb, alpha])
    master = crop_to_content(Image.fromarray(rgba, "RGBA"))

    for name, size in OUTPUTS:
        img = master.resize((size, size), Image.LANCZOS)
        img.save(LOGO_DIR / name, optimize=True)
        print(f"{name:<18} {size}x{size}  {(LOGO_DIR / name).stat().st_size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
