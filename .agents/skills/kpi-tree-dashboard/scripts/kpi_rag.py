#!/usr/bin/env python3
"""
KPI RAG (Red/Amber/Green) status engine: scores each metric against its
target and threshold bands, and rolls up leading indicators to flag when
they predict a lagging outcome is at risk before that outcome actually misses.

Usage:
    python3 kpi_rag.py --config kpis.json

kpis.json shape:
{
  "metrics": [
    {"name": "Revenue", "type": "lagging", "actual": 1850000, "target": 2000000, "red_below_pct": 90, "amber_below_pct": 97},
    {"name": "Pipeline Coverage", "type": "leading", "actual": 2.1, "target": 3.0, "red_below_pct": 80, "amber_below_pct": 95, "predicts": "Revenue"}
  ]
}
red_below_pct/amber_below_pct: actual as % of target below which status is RED/AMBER.
"""
import argparse
import json


def status(actual, target, red_pct, amber_pct):
    if target == 0:
        return "N/A"
    pct_of_target = actual / target * 100
    if pct_of_target < red_pct:
        return "RED"
    elif pct_of_target < amber_pct:
        return "AMBER"
    else:
        return "GREEN"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", required=True)
    args = ap.parse_args()
    with open(args.config) as f:
        cfg = json.load(f)

    metrics = cfg["metrics"]
    statuses = {}

    print("=== KPI Tree: RAG Status ===\n")
    print(f"{'Metric':<22}{'Type':<10}{'Actual':>12}{'Target':>12}{'% of Target':>13}{'Status':>8}")
    print("-" * 80)

    for m in metrics:
        s = status(m["actual"], m["target"], m["red_below_pct"], m["amber_below_pct"])
        statuses[m["name"]] = s
        pct = m["actual"] / m["target"] * 100 if m["target"] else 0
        print(f"{m['name']:<22}{m['type']:<10}{m['actual']:>12,.1f}{m['target']:>12,.1f}"
              f"{pct:>12.0f}%{s:>8}")

    print("\n=== Leading Indicator Early Warnings ===")
    warnings = []
    for m in metrics:
        if m["type"] == "leading" and m.get("predicts"):
            leading_status = statuses.get(m["name"])
            lagging_name = m["predicts"]
            lagging_status = statuses.get(lagging_name)
            if leading_status in ("RED", "AMBER") and lagging_status == "GREEN":
                warnings.append((m["name"], leading_status, lagging_name, lagging_status))

    if warnings:
        for lead, lead_status, lag, lag_status in warnings:
            print(f"\n>>> EARLY WARNING: {lead} is {lead_status}, but {lag} still shows")
            print(f"    {lag_status}. The leading indicator suggests {lag} is at risk of")
            print(f"    slipping even though it hasn't shown up in the lagging number yet.")
    else:
        print("\nNo leading indicators are currently flagging a risk that hasn't yet")
        print("shown up in their corresponding lagging metric.")


if __name__ == "__main__":
    main()
