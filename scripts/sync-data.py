"""Refresh the offline file:// fallback from the editable JSON files."""
from pathlib import Path
import json
root = Path(__file__).resolve().parents[1]
data = {key: json.loads((root / "data" / f"{key}.json").read_text(encoding="utf-8"))
        for key in ("config", "projects", "skills")}
(root / "assets" / "js" / "offline-data.js").write_text(
    "// GENERATED from /data/*.json. Run python scripts/sync-data.py after editing.\n"
    + "window.PORTFOLIO_OFFLINE_DATA = " + json.dumps(data, indent=2, ensure_ascii=False) + ";\n",
    encoding="utf-8",
)
print("Offline data synchronized.")
