#!/usr/bin/env python3
"""Make a web-ready copy of a club photo.

Usage:
    python3 scripts/optimize-photo.py <input.jpg|png|webp> <output.webp> [--lift 0.9] [--max 1600]

What it does:
  * fixes rotation from camera metadata
  * strips EXIF/location data
  * resizes so the long side is at most --max pixels (default 1600)
  * optionally brightens shadows (--lift < 1.0, e.g. 0.85 for a backlit photo)
  * saves WebP at quality 78
  * prints width, height and a tiny blur placeholder to paste into src/data/photos.ts

iPhone HEIC files: convert first on a Mac with
    sips -s format jpeg IMG_1234.HEIC --out IMG_1234.jpg

Needs Pillow:  python3 -m pip install Pillow
"""
import argparse
import base64
import io
import sys

from PIL import Image, ImageOps


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("src")
    parser.add_argument("dest")
    parser.add_argument("--max", type=int, default=1600)
    parser.add_argument("--lift", type=float, default=1.0, help="gamma below 1 brightens shadows")
    parser.add_argument("--quality", type=int, default=78)
    args = parser.parse_args()

    im = Image.open(args.src)
    im = ImageOps.exif_transpose(im).convert("RGB")
    im.thumbnail((args.max, args.max), Image.LANCZOS)

    if args.lift != 1.0:
        lut = [round(255 * ((i / 255) ** args.lift)) for i in range(256)]
        im = im.point(lut * 3)

    im.save(args.dest, "WEBP", quality=args.quality, method=6)

    tiny = im.copy()
    tiny.thumbnail((16, 16))
    buf = io.BytesIO()
    tiny.save(buf, "WEBP", quality=40)
    blur = "data:image/webp;base64," + base64.b64encode(buf.getvalue()).decode()

    print(f'{args.dest}\twidth: {im.width}, height: {im.height}\tblurDataURL: "{blur}"')
    return 0


if __name__ == "__main__":
    sys.exit(main())
