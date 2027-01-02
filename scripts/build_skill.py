#!/usr/bin/env python3
"""Build a reproducible skill ZIP with declared compact recipe media."""
from pathlib import Path
import argparse
import json
import zipfile

from validate_library import validate
from media_store import load_manifest, local_media
from detail_media import load_quality, validate_quality
from reference_docs import lightweight_document, offline_document


def package_payload(path):
    """Keep editable JSON readable on disk and compact in the distributed skill."""
    payload = path.read_bytes()
    if path.suffix == '.json':
        return json.dumps(json.loads(payload), ensure_ascii=False,
                          separators=(',', ':')).encode()
    return payload


def main():
    root = Path(__file__).resolve().parent.parent
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--with-media', action='store_true', help='生成含完整参考与原尺寸细节的离线包')
    args = parser.parse_args()
    catalog, errors = validate(root)
    if errors:
        raise SystemExit('\n'.join(errors))
    paths = [root / 'SKILL.md', *sorted(root.glob('README*.md'))]
    for folder in ('agents', 'references', 'scripts'):
        paths.extend(p for p in (root / folder).rglob('*')
                     if p.is_file() and (p.suffix in {'.md', '.json', '.py', '.yaml', '.yml'}
                                        or (p.is_relative_to(root / 'references/templates')
                                            and p.suffix in {'.html', '.css', '.js', '.sh'}))
                     and '__pycache__' not in p.parts)
    # Runnable references are loaded on demand, separately from instruction text.
    # Bound both groups so adding a demo cannot silently bundle an application.
    templates = [p for p in paths if p.is_relative_to(root / 'references/templates')]
    core = [p for p in paths if p not in templates]
    if sum(len(package_payload(p)) for p in core) > 2 * 1024 * 1024:
        raise SystemExit('Core skill exceeds 2 MiB; inspect unexpected bundled content.')
    # The deduplicated 18-scene source reference includes one embedded font and
    # photo set. Keep its allowance separate from the existing demo budget.
    lumen_templates = [p for p in templates
                       if p.is_relative_to(root / 'references/templates/admin-lumen')]
    if sum(p.stat().st_size for p in lumen_templates) > 512 * 1024:
        raise SystemExit('Lumen reference exceeds 512 KiB; inspect repeated assets or scripts.')
    video_templates = [p for p in templates
                       if p.is_relative_to(root / 'references/templates/admin-video-motion')]
    if sum(p.stat().st_size for p in video_templates) > 256 * 1024:
        raise SystemExit('Video reconstruction references exceed 256 KiB; inspect repeated code/assets.')
    if sum(p.stat().st_size for p in templates if p not in lumen_templates + video_templates) > 256 * 1024:
        raise SystemExit('Runnable references exceed 256 KiB; inspect unexpected template content.')
    bundled = [root / p for p, record in load_manifest(root)['files'].items()
               if record.get('bundled')]
    # Keep the existing library budget intact. The second admin style has a
    # separate, bounded allowance for exactly two readable theme references.
    pastel_previews = [p for p in bundled if p.relative_to(root).as_posix() in {
        'assets/details/enterprise-workbenches/pastel-admin-light.webp',
        'assets/details/enterprise-workbenches/pastel-admin-dark.webp',
    }]
    if sum(p.stat().st_size for p in pastel_previews) > 1024 * 1024:
        raise SystemExit('Pastel admin theme previews exceed 1 MiB; review encoding and duplicate states.')
    video_evidence = [p for p in bundled if p.is_relative_to(
        root / 'assets/details/enterprise-workbenches/video-motion')]
    # Bounded native-pixel crops of the two user-supplied videos; never bundle
    # the raw source videos or treat preview zoom as production geometry.
    if sum(p.stat().st_size for p in video_evidence) > 20 * 1024 * 1024:
        raise SystemExit('Video evidence exceeds 20 MiB; review crop selection and duplicated frames.')
    if sum(p.stat().st_size for p in bundled if p not in pastel_previews + video_evidence) > 32 * 1024 * 1024:
        raise SystemExit('Bundled reference media exceeds 32 MiB; review duplicate states and encoding.')
    members = [(path, path.relative_to(root).as_posix()) for path in paths + bundled]
    if args.with_media:
        quality_errors = validate_quality(root, check_files=True)
        if quality_errors:
            raise SystemExit('\n'.join(quality_errors))
        manifest = load_manifest(root)
        for value, record in manifest['files'].items():
            if record.get('bundled'):
                continue
            path = local_media(manifest, value, root)
            if path is None:
                raise SystemExit(f'Missing {value}; run fetch_media.py --all first.')
            members.append((path, value))
        quality = load_quality(root)
        for value in quality['files']:
            if value in manifest['files']:
                continue
            path = local_media(quality, value, root)
            if path is None:
                raise SystemExit(f'Missing {value}; run fetch_media.py --all first.')
            members.append((path, value))
    total = 0
    destination = root / ('dist/ui-atlas-offline.zip' if args.with_media else 'dist/ui-atlas.zip')
    destination.parent.mkdir(exist_ok=True)
    manifest, quality = load_manifest(root), load_quality(root)
    with zipfile.ZipFile(destination, 'w', compression=zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
        for path, relative in sorted(members, key=lambda item: item[1]):
            info = zipfile.ZipInfo('ui-atlas/' + relative, (2026, 1, 1, 0, 0, 0))
            info.compress_type = zipfile.ZIP_DEFLATED
            info.external_attr = 0o644 << 16
            payload = package_payload(path)
            if path.suffix == '.md':
                if args.with_media:
                    prefix = '../' * (len(Path(relative).parts) - 1)
                    payload = offline_document(payload.decode(), manifest, quality, prefix).encode()
                else:
                    payload = lightweight_document(payload.decode(), catalog['items'], manifest, quality).encode()
            archive.writestr(info, payload)
            total += len(payload)
    print(f'{destination}\n{len(members)} files; {total:,} bytes unpacked; {destination.stat().st_size:,} bytes ZIP')


if __name__ == '__main__':
    main()
