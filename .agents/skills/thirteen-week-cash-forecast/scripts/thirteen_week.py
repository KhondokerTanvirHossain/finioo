#!/usr/bin/env python3
"""
13-week direct-method cash forecast: projects weekly cash position from
actual inflows/outflows, flags any week the balance drops below a stated
minimum, and shows the exact week and shortfall amount.

Usage:
    python3 thirteen_week.py --config cash13.json

cash13.json shape:
{
  "starting_cash": 850000,
  "minimum_cash_balance": 200000,
  "weeks": [
    {"week": 1, "inflows": 180000, "outflows": 210000},
    {"week": 2, "inflows": 165000, "outflows": 195000}
  ]
}
Provide all 13 weeks.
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

    balance = cfg["starting_cash"]
    minimum = cfg["minimum_cash_balance"]

    print("=== 13-Week Cash Forecast ===\n")
    print(f"Starting cash: {money(balance)}")
    print(f"Minimum cash balance: {money(minimum)}\n")
    print(f"{'Week':<6}{'Inflows':>13}{'Outflows':>13}{'Net':>13}{'Balance':>15}{'vs Min':>13}")
    print("-" * 73)

    breach_weeks = []
    for w in cfg["weeks"]:
        net = w["inflows"] - w["outflows"]
        balance += net
        headroom = balance - minimum
        flag = "" if headroom >= 0 else " <-- BREACH"
        print(f"{w['week']:<6}{money(w['inflows']):>13}{money(w['outflows']):>13}"
              f"{money(net):>13}{money(balance):>15}{money(headroom):>13}{flag}")
        if headroom < 0:
            breach_weeks.append((w["week"], balance, headroom))

    print(f"\nEnding cash (week {cfg['weeks'][-1]['week']}): {money(balance)}")

    if breach_weeks:
        first_breach = breach_weeks[0]
        print(f"\n>>> FLAG: cash balance drops below the minimum threshold starting week")
        print(f"    {first_breach[0]}, reaching {money(first_breach[1])} "
              f"({money(first_breach[2])} below minimum).")
        print(f"    {len(breach_weeks)} of 13 weeks breach the minimum. This needs a specific")
        print("    action before week {} — draw on a credit line, delay a payable,".format(first_breach[0]))
        print("    accelerate a receivable, or cut a planned outflow.")
    else:
        print("\nNo week breaches the minimum cash balance across the 13-week horizon.")


if __name__ == "__main__":
    main()
