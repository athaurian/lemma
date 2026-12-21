#!/usr/bin/env python3
"""Shrink shipped assets after `astro build` without touching source files.

- Removes legacy WOFF/TTF fonts and their CSS fallbacks, keeping WOFF2 only.
- Minifies SVG diagrams (XML declaration, comments, whitespace between tags).
- Recompresses PNG diagrams losslessly when Pillow is available.
- Caches optimized files in .cache/assets, keyed by source bytes.
"""
import glob
import hashlib
import os
import re
import sys

DIST = os.path.join(os.getcwd(), "dist")
CACHE = os.path.join(os.getcwd(), ".cache", "assets")


def cache_key(data):
    return hashlib.sha256(data).hexdigest()[:20]


def cached_optimize(data, ext, optimize):
    key = cache_key(data)
    os.makedirs(CACHE, exist_ok=True)
    cached = os.path.join(CACHE, f"{key}{ext}")
    if os.path.exists(cached):
        with open(cached, "rb") as handle:
            return handle.read(), True
    optimized = optimize(data)
    if len(optimized) >= len(data):
        optimized = data
    tmp = cached + ".tmp"
    with open(tmp, "wb") as handle:
        handle.write(optimized)
    os.replace(tmp, cached)
    return optimized, False


def minify_svg(data):
    text = data.decode("utf-8")
    text = re.sub(r"<\?xml[^>]*\?>\s*", "", text)
    text = re.sub(r"<!--.*?-->", "", text, flags=re.S)
    if "<text" not in text:
        text = re.sub(r">\s+<", "><", text)
    return text.strip().encode("utf-8")


def optimize_png(data):
    try:
        from PIL import Image
    except ImportError:
        return data
    import io

    image = Image.open(io.BytesIO(data))
    before = image.tobytes()
    buffer = io.BytesIO()
    image.save(buffer, format="PNG", optimize=True, compress_level=9)
    output = buffer.getvalue()
    check = Image.open(io.BytesIO(output))
    if check.mode != image.mode or check.size != image.size or check.tobytes() != before:
        return data
    return output


def strip_legacy_fonts():
    removed = 0
    css_saved = 0
    for path in glob.glob(os.path.join(DIST, "_astro", "*.css")):
        with open(path, encoding="utf-8") as handle:
            css = handle.read()
        updated = re.sub(
            r',?url\([^)]*\.(?:woff|ttf)\)(?:format\("(?:woff|truetype)"\))?',
            "",
            css,
        )
        if updated != css:
            css_saved += len(css) - len(updated)
            with open(path, "w", encoding="utf-8") as handle:
                handle.write(updated)
    for pattern in ("*.woff", "*.ttf"):
        for path in glob.glob(os.path.join(DIST, "_astro", pattern)):
            os.remove(path)
            removed += 1
    return removed, css_saved


def optimize_diagrams():
    source_before = source_after = 0
    cache_hits = 0
    changed = 0
    for path in glob.glob(os.path.join(DIST, "diagrams", "*")):
        ext = os.path.splitext(path)[1].lower()
        optimize = None
        if ext == ".svg":
            optimize = minify_svg
        elif ext == ".png":
            optimize = optimize_png
        if optimize is None:
            continue
        with open(path, "rb") as handle:
            data = handle.read()
        output, hit = cached_optimize(data, ext, optimize)
        source_before += len(data)
        source_after += len(output)
        if hit:
            cache_hits += 1
        else:
            changed += 1
        if len(output) < len(data):
            tmp = path + ".opt"
            with open(tmp, "wb") as handle:
                handle.write(output)
            os.replace(tmp, path)
    return source_before, source_after, cache_hits, changed


def main():
    if not os.path.isdir(DIST):
        print("dist not found, nothing to optimize", file=sys.stderr)
        return 1
    removed, css_saved = strip_legacy_fonts()
    before, after, hits, changed = optimize_diagrams()
    print(
        f"assets optimized: {removed} legacy fonts removed, CSS -{css_saved} B, "
        f"diagrams {before} -> {after} B ({hits} cached, {changed} new)"
    )
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
