import json
import re
from datetime import datetime, timezone
from pathlib import Path
from urllib.request import urlopen

url = "https://scholar.google.com/citations?user=d_X9hrIAAAAJ&hl=en"
with urlopen(url, timeout=25) as response:
    page = response.read().decode("utf-8")

table = re.search(r'<table[^>]*id="gsc_rsb_st"[^>]*>(.*?)</table>', page, re.S)
if not table or "Qinglun Zhang" not in page:
    raise ValueError("Scholar profile unavailable, keeping previous data")
row = re.search(r'Citations.*?<td class="gsc_rsb_std">([0-9,]+)</td>', table[1], re.S)
if not row or int(row[1].replace(",", "")) <= 0:
    raise ValueError("Invalid citation count, keeping previous data")
data = {
    "citations": int(row[1].replace(",", "")),
    "updated": datetime.now(timezone.utc).date().isoformat(),
}
Path("citations.json").write_text(json.dumps(data) + "\n", encoding="utf-8")
