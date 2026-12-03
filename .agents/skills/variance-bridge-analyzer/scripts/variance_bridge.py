#!/usr/bin/env python3
"""
Variance bridge: decomposes a budget-to-actual revenue variance into price,
volume, and mix effects, so "we missed by $400K" becomes "volume was fine,
price realization was the problem."

Usage:
    python3 variance_bridge.py --config variance.json

variance.json shape:
{
  "products": [
    {"name": "Product A", "plan_volume": 1000, "actual_volume": 1100, "plan_price": 100, "actual_price": 95},
    {"name": "Product B", "plan_volume": 500, "actual_volume": 420, "plan_price": 200, "actual_price": 205}
  ]
}
Standard bridge method: Volume effect = (actual_vol - plan_vol) * plan_price
Price effect = (actual_price - plan_price) * actual_vol
Mix effect is captured implicitly at the product level by using actual_vol
in the price effect and plan_price in the volume effect (this ordering
convention is stated explicitly since bridges are sensitive to sequencing).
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

    products = cfg["products"]

    print("=== Variance Bridge: Plan vs Actual Revenue ===\n")
    print(f"{'Product':<14}{'Plan Rev':>12}{'Actual Rev':>12}{'Volume Eff.':>13}{'Price Eff.':>13}{'Total Var.':>13}")
    print("-" * 77)

    total_plan_rev = 0
    total_actual_rev = 0
    total_volume_effect = 0
    total_price_effect = 0

    for p in products:
        plan_rev = p["plan_volume"] * p["plan_price"]
        actual_rev = p["actual_volume"] * p["actual_price"]
        volume_effect = (p["actual_volume"] - p["plan_volume"]) * p["plan_price"]
        price_effect = (p["actual_price"] - p["plan_price"]) * p["actual_volume"]
        total_var = actual_rev - plan_rev

        total_plan_rev += plan_rev
        total_actual_rev += actual_rev
        total_volume_effect += volume_effect
        total_price_effect += price_effect

        print(f"{p['name']:<14}{money(plan_rev):>12}{money(actual_rev):>12}"
              f"{money(volume_effect):>13}{money(price_effect):>13}{money(total_var):>13}")

    total_variance = total_actual_rev - total_plan_rev

    print("-" * 77)
    print(f"{'TOTAL':<14}{money(total_plan_rev):>12}{money(total_actual_rev):>12}"
          f"{money(total_volume_effect):>13}{money(total_price_effect):>13}{money(total_variance):>13}")

    print(f"\nTotal revenue variance: {money(total_variance)} "
          f"({total_variance/total_plan_rev*100:+.1f}% vs plan)")
    print(f"  Volume effect: {money(total_volume_effect)}")
    print(f"  Price effect:  {money(total_price_effect)}")

    if abs(total_volume_effect) > abs(total_price_effect) * 1.5:
        print("\n>>> READ: this variance is primarily a VOLUME story. Price realization")
        print("    is roughly on plan. Investigate what drove units, not pricing.")
    elif abs(total_price_effect) > abs(total_volume_effect) * 1.5:
        print("\n>>> READ: this variance is primarily a PRICE story. Volume is roughly")
        print("    on plan. Investigate discounting, mix shift, or list price execution.")
    else:
        print("\n>>> READ: both volume and price contributed meaningfully. This is not")
        print("    a single-cause story, investigate both levers.")


if __name__ == "__main__":
    main()
