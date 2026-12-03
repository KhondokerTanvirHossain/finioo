#!/usr/bin/env python3
"""
Cash runway and burn multiple calculator: computes gross burn, net burn,
runway to zero cash, and the burn multiple (net burn / net new ARR) —
the metric that separates "spending a lot because growing fast" from
"spending a lot for not much growth."

Usage:
    python3 runway_calc.py --config runway.json

runway.json shape:
{
  "current_cash": 4200000,
  "monthly_revenue": 380000,
  "monthly_gross_burn": 620000,
  "arr_start_of_period": 4100000,
  "arr_end_of_period": 4560000,
  "period_months": 3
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

    cash = cfg["current_cash"]
    revenue = cfg["monthly_revenue"]
    gross_burn = cfg["monthly_gross_burn"]
    net_burn = gross_burn - revenue

    print("=== Cash Runway & Burn Analysis ===\n")
    print(f"Current cash: {money(cash)}")
    print(f"Monthly revenue: {money(revenue)}")
    print(f"Monthly gross burn (total cash outflow): {money(gross_burn)}")
    print(f"Monthly net burn (gross burn - revenue): {money(net_burn)}")

    if net_burn > 0:
        runway_months = cash / net_burn
        print(f"\nRunway to zero cash: {runway_months:.1f} months")
        if runway_months < 6:
            print(">>> FLAG: under 6 months of runway. This is fundraising-urgency territory,")
            print("    not a routine monitoring item.")
        elif runway_months < 12:
            print(">>> NOTE: under 12 months of runway. Fundraising timeline should already")
            print("    be in motion, accounting for a realistic 4-6 month raise process.")
    else:
        print("\nNet burn is zero or negative. The business is at or above breakeven; runway")
        print("is not a binding constraint at the current run rate.")

    arr_start = cfg.get("arr_start_of_period")
    arr_end = cfg.get("arr_end_of_period")
    period_months = cfg.get("period_months")
    if arr_start is not None and arr_end is not None and period_months:
        net_new_arr = arr_end - arr_start
        total_net_burn = net_burn * period_months
        print(f"\n=== Burn Multiple (over {period_months} months) ===")
        print(f"Net new ARR: {money(net_new_arr)}")
        print(f"Total net burn: {money(total_net_burn)}")
        if net_new_arr > 0:
            burn_multiple = total_net_burn / net_new_arr
            print(f"Burn multiple: {burn_multiple:.2f}x")
            if burn_multiple < 1:
                print("Read: excellent. Under 1x means net new ARR exceeds net burn.")
            elif burn_multiple < 2:
                print("Read: good. Efficient growth for most stages.")
            elif burn_multiple < 3:
                print("Read: acceptable but worth watching, particularly at later stages.")
            else:
                print(">>> FLAG: burn multiple over 3x. Spending a lot of cash for a little")
                print("    growth. This needs investigation before it needs a bigger check size.")
        else:
            print(">>> FLAG: net new ARR is zero or negative while burning cash. Burn")
            print("    multiple is undefined/infinite, this is the most urgent read in this report.")


if __name__ == "__main__":
    main()
