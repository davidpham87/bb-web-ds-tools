#!/usr/bin/env python3
"""Assemble a sequence of PNG frames into an optimized animated GIF.

Usage:
    python3 scripts/assemble_gif.py <manifest.json> <output.gif> [options]

Manifest JSON format:
    [
        {"path": "/path/to/frame_001.png", "duration": 600},
        {"path": "/path/to/frame_002.png", "duration": 900}
    ]
"""

import argparse
import hashlib
import json
import os
from PIL import Image, ImageChops


def frames_nearly_identical(img_a: Image.Image, img_b: Image.Image) -> bool:
    """Fast exact/near-exact check on resized RGB frames."""
    if img_a.size != img_b.size:
        return False
    diff = ImageChops.difference(img_a, img_b)
    return diff.getbbox() is None


def save_contact_sheet(rgb_frames: list[Image.Image], sheet_path: str, max_tiles: int = 6) -> None:
    n = len(rgb_frames)
    if n == 0:
        return
    if n <= max_tiles:
        idxs = list(range(n))
    else:
        idxs = [round(i * (n - 1) / (max_tiles - 1)) for i in range(max_tiles)]
    cols = min(3, len(idxs))
    rows = (len(idxs) + cols - 1) // cols
    tw, th = 480, 270
    sheet = Image.new("RGB", (cols * tw, rows * th), (24, 24, 24))
    for i, fidx in enumerate(idxs):
        tile = rgb_frames[fidx].resize((tw, th), Image.Resampling.LANCZOS)
        sheet.paste(tile, ((i % cols) * tw, (i // cols) * th))
    os.makedirs(os.path.dirname(os.path.abspath(sheet_path)), exist_ok=True)
    sheet.save(sheet_path)


def assemble_gif(
    manifest_path: str,
    output_path: str,
    width: int,
    height: int,
    min_frames: int = 1,
    contact_sheet: str | None = None,
) -> None:
    with open(manifest_path, "r", encoding="utf-8") as f:
        entries = json.load(f)

    if not entries:
        raise ValueError(f"No frames in manifest: {manifest_path}")

    dedup_rgb: list[Image.Image] = []
    durations: list[int] = []

    for entry in entries:
        frame_path = entry["path"]
        duration = int(entry.get("duration", 600))
        with Image.open(frame_path) as img:
            rgb = img.convert("RGB")
            if rgb.size != (width, height):
                rgb = rgb.resize((width, height), Image.Resampling.LANCZOS)

        if dedup_rgb and frames_nearly_identical(dedup_rgb[-1], rgb):
            durations[-1] += duration
        else:
            dedup_rgb.append(rgb)
            durations.append(duration)

    if len(dedup_rgb) < min_frames:
        raise RuntimeError(
            f"Quality check failed for {output_path}: only {len(dedup_rgb)} distinct "
            f"frame(s) captured (minimum required: {min_frames})."
        )

    # Quantize with a shared global palette built from representative frames so
    # UI colors stay consistent and file size stays compact without flicker.
    paletted_frames: list[Image.Image] = []
    sample_step = max(1, len(dedup_rgb) // 8)
    sample_imgs = dedup_rgb[::sample_step]
    mosaic_h = height * len(sample_imgs)
    mosaic = Image.new("RGB", (width, mosaic_h))
    for idx, im in enumerate(sample_imgs):
        mosaic.paste(im, (0, idx * height))
    palette_img = mosaic.quantize(colors=256, method=Image.Quantize.FASTOCTREE)

    for rgb in dedup_rgb:
        paletted = rgb.quantize(palette=palette_img, dither=Image.Dither.NONE)
        paletted_frames.append(paletted)

    os.makedirs(os.path.dirname(os.path.abspath(output_path)), exist_ok=True)
    paletted_frames[0].save(
        output_path,
        save_all=True,
        append_images=paletted_frames[1:],
        duration=durations,
        loop=0,
        optimize=True,
        disposal=1,
    )

    if contact_sheet:
        save_contact_sheet(dedup_rgb, contact_sheet)

    total_sec = sum(durations) / 1000.0
    size_kb = os.path.getsize(output_path) / 1024.0
    print(
        f"Saved {output_path} ({width}x{height}, {len(paletted_frames)} distinct frames, "
        f"{total_sec:.1f}s, {size_kb:.1f} KB)"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Assemble PNG frames into an optimized GIF.")
    parser.add_argument("manifest", help="Path to JSON manifest of frames and durations.")
    parser.add_argument("output", help="Output GIF file path.")
    parser.add_argument("--width", type=int, default=960, help="Target GIF width (default: 960).")
    parser.add_argument("--height", type=int, default=540, help="Target GIF height (default: 540).")
    parser.add_argument(
        "--min-frames",
        type=int,
        default=1,
        help="Minimum distinct frames required for quality check (default: 1).",
    )
    parser.add_argument(
        "--contact-sheet",
        default=None,
        help="Optional output PNG path for a 6-tile visual review contact sheet.",
    )
    args = parser.parse_args()
    assemble_gif(
        args.manifest,
        args.output,
        args.width,
        args.height,
        min_frames=args.min_frames,
        contact_sheet=args.contact_sheet,
    )


if __name__ == "__main__":
    main()
