"""Compare two saved Zi Wei charts by palace branch, without a network call."""
import sys

from sdk.python.orbityao_demo import demo

BRANCHES = "ZI CHOU YIN MAO CHEN SI WU WEI SHEN YOU XU HAI".split()


def index_chart(reply):
    if (reply["apiVersion"], reply["engine"], reply["mode"]) != ("v1", "ziwei", "CHART"):
        raise ValueError("Expected a v1 Zi Wei chart")
    chart = reply["result"]["chart"]
    rows = chart["palaces"]
    palaces = {row["branch"]: row for row in rows}
    if len(rows) != len(BRANCHES) or palaces.keys() != set(BRANCHES):
        raise ValueError("Expected one palace per branch")
    for row in rows:
        if not isinstance(row["stars"], list) or not row["name"]:
            raise ValueError("Expected a palace name and a list of main stars")
    return (chart["ming"], chart["shen"], chart["bureau"]), palaces


def compare(solar, lunar):
    core, palaces = index_chart(solar)
    other_core, other_palaces = index_chart(lunar)
    if core != other_core:
        raise ValueError("Life palace, body palace or bureau differs")
    for branch in BRANCHES:
        if palaces[branch] != other_palaces[branch]:
            raise ValueError(f"Palace differs at {branch}")
    empty = [b for b in BRANCHES if not palaces[b]["stars"]]
    return f"12 matching palaces (offline) | No main stars: {', '.join(empty) or 'none'}"


if __name__ == "__main__":
    if len(sys.argv) != 1:
        sys.exit("Usage: python3 -B -m examples.compare_ziwei")
    try:
        print(compare(demo("ziwei")["response"], demo("ziwei_lunar")["response"]))
    except (KeyError, OSError, TypeError, ValueError) as error:
        sys.exit(f"Check the two saved charts: {error}")
