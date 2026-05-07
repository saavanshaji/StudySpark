import json
from pathlib import Path

REQUIRED_FIELDS = ["site", "publisher", "type", "version", "made_with_count"]

def load_config(file_name="../data.json"):
    try:
        path = Path(file_name)
        data = json.loads(path.read_text(encoding="utf-8"))

        missing = [field for field in REQUIRED_FIELDS if field not in data]

        if missing:
            return {"ok": False, "error": f"Missing fields: {', '.join(missing)}"}

        return {"ok": True, "data": data}

    except FileNotFoundError:
        return {"ok": False, "error": "Data file was not found."}
    except json.JSONDecodeError:
        return {"ok": False, "error": "Data file is not valid JSON."}
    except Exception:
        return {"ok": False, "error": "Unexpected application error."}

print(load_config())
