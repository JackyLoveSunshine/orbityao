"""Run with Python 3.12, pip and setuptools 79.0.1. No network or service keys."""
import argparse
import gzip
from email import message_from_bytes
from hashlib import sha256
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import tarfile
from tempfile import TemporaryDirectory
import zipfile

version = "0.4.1"
base = f"orbityao-{version}"
info = base + ".dist-info/"
sdk = Path(__file__).resolve().parents[1] / "sdk"


def check(condition, label):
    if not condition:
        raise SystemExit("Package check failed: " + label)


def verify(name, entries, files, metadata):
    check(set(entries) == set(files.values()) | set(metadata), name + " manifest")
    for source, member in files.items():
        check(entries[member] == (sdk / source).read_bytes(), member)
    private_paths = (b"/Users/", b"/home/", b"/Volumes/", b"/private/", b"\\Users\\",
                     bytes(root), bytes(sdk))
    check(not any(path in data for data in entries.values() for path in private_paths),
          name + " contains local paths")
    print(name, sha256((root / name).read_bytes()).hexdigest(), sorted(entries))


def normalize_source(path):
    clean = path.with_suffix(".clean")
    with tarfile.open(path) as original, clean.open("wb") as raw, \
            gzip.GzipFile(filename="", mode="wb", fileobj=raw, mtime=0) as stream, \
            tarfile.open(fileobj=stream, mode="w", format=tarfile.USTAR_FORMAT) as archive:
        for item in original:
            check(item.isfile() or item.isdir(), "unexpected source entry")
            item.uid = item.gid = 0
            item.uname = item.gname = ""
            item.pax_headers.clear()
            archive.addfile(item, original.extractfile(item) if item.isfile() else None)
    with tarfile.open(path) as original, tarfile.open(clean) as result:
        def contents(archive):
            return [(m.name, m.type, archive.extractfile(m).read() if m.isfile() else None)
                    for m in archive]
        check(contents(original) == contents(result), "source contents changed")
    clean.replace(path)


def read_tar(name, prefix):
    check((root / name).read_bytes()[3] == 0, "unexpected gzip fields")
    with tarfile.open(root / name) as archive:
        files = {}
        for item in archive:
            check(not (item.uid or item.gid or item.uname or item.gname or item.pax_headers
                       or item.linkname), "unexpected tar metadata")
            if item.isdir():
                check(item.name in {prefix.rstrip("/"), prefix + "python",
                                    prefix + "python/orbityao.egg-info"}, "unexpected directory")
                continue
            key = item.name.removeprefix(prefix)
            check(item.isfile() and key != item.name and key not in files, item.name)
            files[key] = archive.extractfile(item).read()
        return files


def verify_metadata(data):
    meta = message_from_bytes(data)
    check(meta["Name"] == "orbityao" and meta["Version"] == version
          and meta["License-Expression"] == "MIT" and not meta.get_all("Requires-Dist"),
          "Python metadata")


parser = argparse.ArgumentParser()
parser.add_argument("--output", type=Path, help="New directory for the three verified packages")
output = parser.parse_args().output
if output:
    check(output.parent.is_dir() and not os.path.lexists(output), "expected a new output directory")

with TemporaryDirectory() as directory:
    root = Path(directory)
    shutil.copytree(sdk, root / "sdk")
    consumer = root / "consumer"
    consumer.mkdir()
    env = {k: v for k, v in os.environ.items() if not k.startswith("ORBITYAO_")}
    env["npm_config_cache"] = str(root / "cache")

    def run(*args, cwd=root):
        subprocess.run(args, cwd=cwd, env=env, check=True)

    run("npm", "pack", "./sdk", "--offline", "--ignore-scripts")
    run(sys.executable, "-c", "from setuptools.build_meta import build_wheel, build_sdist; "
        "build_wheel('..'); build_sdist('..')", cwd=root / "sdk")
    tgz = base + ".tgz"
    wheel = base + "-py3-none-any.whl"
    source = base + ".tar.gz"
    normalize_source(root / source)
    npm = read_tar(tgz, "package/")
    verify(tgz, npm, {path: path for path in
                      ("node/index.mjs", "node/index.d.mts", "LICENSE", "README.md", "package.json")}, [])
    pkg = json.loads(npm["package.json"])
    check(pkg["name"] == "orbityao" and pkg["version"] == version and pkg["license"] == "MIT"
          and not any(pkg.get(key) for key in ("dependencies", "peerDependencies", "optionalDependencies")),
          "npm metadata")
    with zipfile.ZipFile(root / wheel) as archive:
        check(not archive.comment and not any(m.extra or m.comment for m in archive.infolist()),
              "unexpected wheel metadata")
        dist = {k: archive.read(k) for k in archive.namelist()}
        check(len(dist) == len(archive.namelist()), "duplicate wheel entries")
    verify(wheel, dist, {"python/orbityao.py": "orbityao.py", "LICENSE": info + "licenses/LICENSE"},
           [info + k for k in ("METADATA", "WHEEL", "RECORD", "top_level.txt")])
    verify_metadata(dist[info + "METADATA"])
    sdist = read_tar(source, base + "/")
    verify(source, sdist, {path: path for path in ("python/orbityao.py", "LICENSE", "README.md", "pyproject.toml")},
           ["PKG-INFO", "setup.cfg"] + ["python/orbityao.egg-info/" + k for k in
                                       ("PKG-INFO", "SOURCES.txt", "dependency_links.txt", "top_level.txt")])
    verify_metadata(sdist["PKG-INFO"])
    run("npm", "install", "--offline", "--ignore-scripts", "--no-audit", "--no-fund", str(root / tgz), cwd=consumer)
    run("node", "--input-type=module", "-e", """
        import {OrbitYao} from 'orbityao'
        import assert from 'node:assert/strict'
        assert.throws(() => new OrbitYao(), /Missing or invalid ORBITYAO_SANDBOX_KEY/)
    """, cwd=consumer)
    run(sys.executable, "-m", "venv", "--without-pip", "venv")
    python = root / "venv/bin/python"
    run(sys.executable, "-m", "pip", "--python", str(python), "install", "--no-index",
        "--no-cache-dir", "--no-deps", str(root / wheel))
    run(str(python), "-I", "-c", """
from orbityao import OrbitYao
try:
    OrbitYao()
except ValueError as err:
    if str(err) != "Missing or invalid ORBITYAO_SANDBOX_KEY":
        raise
else:
    raise SystemExit("Missing key accepted")
""", cwd=consumer)
    print("Both local package imports and missing-key checks passed")
    if output:
        output.mkdir(mode=0o700)
        try:
            for name in (tgz, wheel, source):
                shutil.copyfile(root / name, output / name)
                check((output / name).read_bytes() == (root / name).read_bytes(), "output mismatch")
        except BaseException:
            for name in (tgz, wheel, source):
                (output / name).unlink(missing_ok=True)
            output.rmdir()
            raise
