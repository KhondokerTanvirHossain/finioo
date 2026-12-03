#!/usr/bin/env python3
"""
Driver-based budget builder: constructs a monthly budget from real volume,
price, and cost drivers by department instead of "last year plus X%", and
phases it across the year.

Usage:
    python3 driver_budget.py --config budget.json

budget.json shape:
{
  "months": 12,
  "revenue_drivers": {
    "starting_units": 1000,
    "monthly_unit_growth_pct": 4,
    "price_per_unit": 250,
    "annual_price_increase_pct": 3,
    "price_increase_month": 7
  },
  "departments": [
    {"name": "Sales & Marketing", "starting_monthly_cost": 180000, "monthly_growth_pct": 2},
    {"name": "R&D", "starting_monthly_cost": 220000, "monthly_growth_pct": 1.5},
    {"name": "G&A", "starting_monthly_cost": 90000, "monthly_growth_pct": 1}
  ]
}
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

    months = cfg["months"]
    rd = cfg["revenue_drivers"]
    units = rd["starting_units"]
    price = rd["price_per_unit"]

    print("=== Driver-Based Budget ===\n")
    print(f"{'Month':<7}{'Units':>10}{'Price':>10}{'Revenue':>14}{'Total Opex':>14}{'EBITDA':>14}")
    print("-" * 72)

    total_revenue = 0
    total_opex_all = 0
    dept_costs = {d["name"]: d["starting_monthly_cost"] for d in cfg["departments"]}

    for m in range(1, months + 1):
        if m > 1:
            units *= (1 + rd["monthly_unit_growth_pct"] / 100)
        if m == rd.get("price_increase_month", 999):
            price *= (1 + rd["annual_price_increase_pct"] / 100)

        revenue = units * price
        month_opex = 0
        for d in cfg["departments"]:
            if m > 1:
                dept_costs[d["name"]] *= (1 + d["monthly_growth_pct"] / 100)
            month_opex += dept_costs[d["name"]]

        ebitda = revenue - month_opex
        total_revenue += revenue
        total_opex_all += month_opex

        print(f"{m:<7}{units:>10,.0f}{price:>10,.0f}{money(revenue):>14}"
              f"{money(month_opex):>14}{money(ebitda):>14}")

    print("-" * 72)
    print(f"{'TOTAL':<27}{money(total_revenue):>14}{money(total_opex_all):>14}"
          f"{money(total_revenue - total_opex_all):>14}")

    print(f"\nFull year revenue: {money(total_revenue)}")
    print(f"Full year opex: {money(total_opex_all)}")
    print(f"Full year EBITDA: {money(total_revenue - total_opex_all)}")
    print(f"EBITDA margin: {(total_revenue - total_opex_all) / total_revenue * 100:.1f}%")


if __name__ == "__main__":
    main()
