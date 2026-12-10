"""Publish only known image assets from the user-supplied experience bundle."""
from pathlib import Path
from zipfile import ZipFile

archive = Path("experience-assets.zip")
target = Path("public/art/experience")
expected = {"Cases-Card.webp", "teams.svg"}
expected.update(f"Cases-Card-{n}.webp" for n in range(1, 18))
expected.update(f"icons/{n}.webp" for n in [4395,4401,4402,4405,4349,4410,4411,4350,4403,4406,4412,4404,4407,4408,4346,4409,4343,4344,4345,4400,4396,4397,4398,4399,4347,4390,4389,4385,4386,4387,4388,4384,4391,4392,4393,4394])
if not archive.is_file():
    print("Experience assets ZIP has not been uploaded yet; retaining existing assets.")
else:
    with ZipFile(archive) as bundle:
        entries = bundle.infolist()
        names = {entry.filename for entry in entries}
        if len(entries) != len(expected) or names != expected:
            raise ValueError(f"Unexpected experience archive contents: missing={expected-names}, extra={names-expected}")
        if sum(entry.file_size for entry in entries) > 20_000_000:
            raise ValueError("Experience archive exceeds uncompressed size limit")
        for entry in entries:
            if entry.file_size > 2_000_000:
                raise ValueError(f"Oversize asset: {entry.filename}")
            data = bundle.read(entry)
            if entry.filename.endswith(".webp") and not (data.startswith(b"RIFF") and data[8:12] == b"WEBP"):
                raise ValueError(f"Invalid WebP: {entry.filename}")
            if entry.filename == "teams.svg" and not data.lstrip().startswith(b"<svg"):
                raise ValueError("Invalid teams.svg")
            path = target / entry.filename
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(data)
        print(f"Installed {len(entries)} experience assets")
