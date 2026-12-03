#!/usr/bin/env python3
"""
Scenario planning calculator: computes probability-weighted outcomes across
base/upside/downside cases and flags the downside case's proximity to a
stated minimum threshold (e.g. minimum cash, covenant floor).

Usage:
    python3 scenario_engine.py --config scenarios.json

scenarios.json shape:
{
  "metric_name": "EBITDA",
  "minimum_threshold": 2000000,
  "scenarios": [
    {"name": "Downside", "probability": 0.25, "value": 1800000},
    {"name": "Base", "probability": 0.5, "value": 3200000},
    {"name": "Upside", "probability": 0.25, "value": 4500000}
  ]
}
Probabilities must sum to 1.0 (+/- 0.01).
"""
import argparse
import json


def money(x):
    return f"${x:,.0f}"


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--config", required=True)
    args = ap.parse_args()
    with open(args.config) as f:
        cfg = json.load(f)

    scenarios = cfg["scenarios"]
    p_sum = sum(s["probability"] for s in scenarios)
    if abs(p_sum - 1.0) > 0.01:
        print(f">>> WARNING: probabilities sum to {p_sum:.2f}, not 1.0. Fix before trusting this output.\n")

    weighted = sum(s["probability"] * s["value"] for s in scenarios)
    worst = min(scenarios, key=lambda s: s["value"])
    best = max(scenarios, key=lambda s: s["value"])

    print(f"=== Scenario Plan: {cfg['metric_name']} ===\n")
    print(f"{'Scenario':<14}{'Probability':>13}{'Value':>16}")
    print("-" * 45)
    for s in scenarios:
        print(f"{s['name']:<14}{s['probability']:>13.0%}{money(s['value']):>16}")

    print(f"\nProbability-weighted {cfg['metric_name']}: {money(weighted)}")
    print(f"Worst case ({worst['name']}): {money(worst['value'])}")
    print(f"Best case ({best['name']}): {money(best['value'])}")

    threshold = cfg.get("minimum_threshold")
    if threshold is not None:
        headroom = worst["value"] - threshold
        headroom_pct = headroom / threshold * 100 if threshold != 0 else 0
        print(f"\nMinimum threshold: {money(threshold)}")
        print(f"Headroom in worst case: {money(headroom)} ({headroom_pct:+.1f}%)")
        if headroom < 0:
            print(f">>> FLAG: the downside scenario breaches the minimum threshold.")
            print("    This needs a stated mitigation or trigger plan, not just a probability note.")
        elif headroom_pct < 15:
            print(f">>> FLAG: downside headroom is under 15%. Thin enough that a modest")
            print("    additional miss would breach the threshold — treat as a live risk.")


if __name__ == "__main__":
    main()
