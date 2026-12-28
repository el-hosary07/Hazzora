"""Prepare the static site and verify local files before uploading to Pages."""

import argparse
from pathlib import Path, PurePosixPath
import re
from shutil import copy2


MEDIA_TYPES = {
    ".avif", ".gif", ".ico", ".jpeg", ".jpg", ".mp4", ".png", ".svg",
    ".webm", ".webp", ".woff", ".woff2",
}
SOURCE_TYPES = {".css", ".html", ".js"}
PUBLIC_TYPES = MEDIA_TYPES | SOURCE_TYPES | {".json", ".txt"}
PATH_TYPES = "|".join(sorted(extension[1:] for extension in PUBLIC_TYPES))
LOCAL_REFERENCE = re.compile(
    r"""(?:["']|\burl\(\s*)(?P<path>(?:\./)?[\w-][\w./-]*\.(?:"""
    + PATH_TYPES
    + r"""))(?:[?#][^\s"')<>]*)?(?=["')\s])"""
)


def build(source: Path, output: Path) -> None:
    files = {
        path.relative_to(source).as_posix(): path
        for path in (*source.iterdir(), *(source / "assets").rglob("*"))
        if path.is_file() and path.suffix in PUBLIC_TYPES
    }
    if "index.html" not in files:
        raise SystemExit("Cannot publish the site without index.html.")

    aliases = {}
    missing = []
    for name, path in sorted(files.items()):
        if path.suffix not in SOURCE_TYPES:
            continue

        references = LOCAL_REFERENCE.finditer(path.read_text(encoding="utf-8-sig"))
        for match in references:
            target = PurePosixPath(name).parent / match["path"]
            requested = target.as_posix()
            if requested in files or requested in aliases:
                continue

            # Old uploads have referenced the same media beside index.html or inside assets/.
            if target.suffix in MEDIA_TYPES:
                alternate = (
                    f"assets/{target.name}" if target.parent == PurePosixPath(".")
                    else target.name if target.parent == PurePosixPath("assets")
                    else None
                )
                if alternate in files:
                    aliases[requested] = files[alternate]
                    continue

            missing.append(f"{name} references missing file {requested}")

    if missing:
        raise SystemExit("\n".join(sorted(set(missing))))

    output.mkdir(parents=True, exist_ok=False)
    for name, source_file in (files | aliases).items():
        destination = output / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        copy2(source_file, destination)
    print(f"Prepared {len(files)} files with {len(aliases)} compatible media paths.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("output", type=Path)
    args = parser.parse_args()
    build(Path(__file__).resolve().parents[1], args.output)
