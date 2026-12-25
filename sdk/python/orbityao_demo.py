"""Read a fixed request and response from the SDK checkout."""
import json
from pathlib import Path

_SAMPLES = Path(__file__).resolve().parents[2] / "samples"
_IDS = (
    "bazi", "ziwei", "ziwei_lunar", "ziwei_stars", "ziwei_fly", "ziwei_software",
    "qimen", "qimen_qin", "qimen_cycle", "meihua", "meihua_count", "meihua_tone",
    "meihua_knife", "meihua_ox", "liuren", "liuren_book", "liuren_clock",
    "liuyao", "liuyao_count", "liuyao_tone", "liuyao_knife", "liuyao_ox",
    "liuyao_coins", "liuyao_coins2", "liuyao_stalk", "liuyao_castTime",
    "bazi_zichu_v2", "bazi_common_v2", "ziwei_software_v2", "qimen_qin_chart_v2",
    "bazi_common_calendar_v2", "qimen_zichu_v2", "qimen_common_rotating_v2", "liuren_branch_depth_v2",
)


def list_demos():
    return list(_IDS)


def demo(sample_id):
    if type(sample_id) is not str or sample_id not in _IDS:
        raise ValueError("Choose one ID from list_demos()")
    return json.loads((_SAMPLES / (sample_id + ".json")).read_text(encoding="utf-8"))
