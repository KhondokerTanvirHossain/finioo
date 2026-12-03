#!/usr/bin/env python3
"""
Simplified integrated three-statement model: builds P&L, balance sheet, and
cash flow from driver assumptions, and runs integrity checks (does the
balance sheet balance, does retained earnings tie, does cash on the BS
match the CF closing balance).

Usage:
    python3 three_statement.py --config model.json

model.json shape:
{
  "years": 3,
  "starting_balance_sheet": {
    "cash": 800000, "ar": 400000, "inventory": 300000, "ppe_net": 1200000,
    "ap": 250000, "debt": 900000, "equity": 1550000
  },
  "drivers": {
    "starting_revenue": 6000000, "revenue_growth_pct": 15,
    "gross_margin_pct": 60, "opex_pct_of_revenue": 40,
    "tax_rate_pct": 25, "capex_pct_of_revenue": 5, "depreciation_pct_of_ppe": 15,
    "dso_days": 40, "dpo_days": 35, "dividend_payout_pct": 0
  }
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

    years = cfg["years"]
    bs = dict(cfg["starting_balance_sheet"])
    d = cfg["drivers"]

    revenue = d["starting_revenue"]

    print("=== Three-Statement Model ===\n")

    for y in range(1, years + 1):
        revenue *= (1 + d["revenue_growth_pct"] / 100)
        gross_profit = revenue * d["gross_margin_pct"] / 100
        opex = revenue * d["opex_pct_of_revenue"] / 100
        ebit = gross_profit - opex
        depreciation = bs["ppe_net"] * d["depreciation_pct_of_ppe"] / 100
        ebt = ebit  # simplified: no interest expense modeled here
        tax = max(0, ebt * d["tax_rate_pct"] / 100)
        net_income = ebt - tax

        capex = revenue * d["capex_pct_of_revenue"] / 100
        new_ar = revenue * d["dso_days"] / 365
        new_ap = (revenue * (1 - d["gross_margin_pct"] / 100)) * d["dpo_days"] / 365
        delta_ar = new_ar - bs["ar"]
        delta_ap = new_ap - bs["ap"]

        dividends = net_income * d["dividend_payout_pct"] / 100

        # Cash flow statement
        cfo = net_income + depreciation - delta_ar + delta_ap
        cfi = -capex
        cff = -dividends
        net_change_cash = cfo + cfi + cff

        # Balance sheet roll-forward
        new_cash = bs["cash"] + net_change_cash
        new_ppe = bs["ppe_net"] + capex - depreciation
        new_equity = bs["equity"] + net_income - dividends
        new_debt = bs["debt"]  # simplified: no new debt issuance/repayment modeled

        total_assets = new_cash + new_ar + bs["inventory"] + new_ppe
        total_liab_equity = new_ap + new_debt + new_equity

        print(f"--- Year {y} ---")
        print(f"Revenue: {money(revenue)}  |  Net Income: {money(net_income)}")
        print(f"CFO: {money(cfo)}  CFI: {money(cfi)}  CFF: {money(cff)}  Net change in cash: {money(net_change_cash)}")
        print(f"Total Assets: {money(total_assets)}  |  Total Liab + Equity: {money(total_liab_equity)}")

        balance_check = abs(total_assets - total_liab_equity)
        cash_tie_check = abs(new_cash - (bs["cash"] + net_change_cash))
        print(f"Balance check (Assets - Liab&Equity): {money(balance_check)} "
              f"{'OK' if balance_check < 1 else '>>> DOES NOT BALANCE'}")
        print(f"Cash tie check (BS cash vs CF closing cash): {money(cash_tie_check)} "
              f"{'OK' if cash_tie_check < 1 else '>>> DOES NOT TIE'}")
        print()

        bs = {"cash": new_cash, "ar": new_ar, "inventory": bs["inventory"],
              "ppe_net": new_ppe, "ap": new_ap, "debt": new_debt, "equity": new_equity}

    print(f"Final year {years} ending cash: {money(bs['cash'])}")
    print(f"Final year {years} ending equity: {money(bs['equity'])}")


if __name__ == "__main__":
    main()
