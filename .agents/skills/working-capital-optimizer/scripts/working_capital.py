#!/usr/bin/env python3
"""
Working capital optimizer: computes the cash conversion cycle (DSO + DIO -
DPO) and ranks specific cash-release levers by dollar impact, so "improve
working capital" becomes a ranked list of concrete actions.

Usage:
    python3 working_capital.py --config wc.json

wc.json shape:
{
  "annual_revenue": 18000000,
  "annual_cogs": 7000000,
  "accounts_receivable": 2800000,
  "inventory": 1400000,
  "accounts_payable": 900000,
  "levers": [
    {"name": "Reduce DSO by 10 days via faster invoicing", "days_impact": 10, "applies_to": "DSO"},
    {"name": "Negotiate 15 extra days with top 3 suppliers", "days_impact": 15, "applies_to": "DPO"},
    {"name": "Reduce safety stock, cut DIO by 8 days", "days_impact": 8, "applies_to": "DIO"}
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

    revenue = cfg["annual_revenue"]
    cogs = cfg["annual_cogs"]
    ar = cfg["accounts_receivable"]
    inv = cfg["inventory"]
    ap_bal = cfg["accounts_payable"]

    dso = ar / revenue * 365
    dio = inv / cogs * 365
    dpo = ap_bal / cogs * 365
    ccc = dso + dio - dpo

    print("=== Cash Conversion Cycle ===\n")
    print(f"DSO (Days Sales Outstanding): {dso:.1f} days")
    print(f"DIO (Days Inventory Outstanding): {dio:.1f} days")
    print(f"DPO (Days Payable Outstanding): {dpo:.1f} days")
    print(f"Cash Conversion Cycle (DSO + DIO - DPO): {ccc:.1f} days")

    daily_cogs = cogs / 365
    daily_revenue = revenue / 365

    print("\n=== Ranked Cash Release Levers ===\n")
    levers = cfg.get("levers", [])
    scored = []
    for lever in levers:
        days = lever["days_impact"]
        applies_to = lever["applies_to"]
        if applies_to == "DSO":
            cash_released = days * daily_revenue
        elif applies_to == "DIO":
            cash_released = days * daily_cogs
        elif applies_to == "DPO":
            cash_released = days * daily_cogs  # extending payables releases cash at cogs rate
        else:
            cash_released = 0
        scored.append((lever["name"], applies_to, days, cash_released))

    scored.sort(key=lambda x: -x[3])
    total_release = sum(s[3] for s in scored)

    for name, applies_to, days, cash in scored:
        print(f"  {name}")
        print(f"    Impact: {days} days on {applies_to} -> {money(cash)} cash released\n")

    print(f"Total cash release potential if all levers executed: {money(total_release)}")
    new_ccc = ccc
    for lever in levers:
        if lever["applies_to"] == "DSO":
            new_ccc -= lever["days_impact"]
        elif lever["applies_to"] == "DIO":
            new_ccc -= lever["days_impact"]
        elif lever["applies_to"] == "DPO":
            new_ccc -= lever["days_impact"]
    print(f"Resulting cash conversion cycle if all levers executed: {new_ccc:.1f} days "
          f"(from {ccc:.1f} days)")


if __name__ == "__main__":
    main()
