---
title: "Customer Acquisition Value Intelligence"
summary: "A BI prototype for a digital bank that connects acquisition spend to customer contribution and compares signup cohorts at the same customer age."
category: "Business Intelligence / Growth Analytics"
technologies: ["Python", "SQL", "DuckDB", "Data modeling", "JavaScript", "GitHub Pages"]
repoUrl: "https://github.com/gabreyrom/customer-acquisition-bi"
demoUrl: "https://gabrielreynosoromero.com/customer-acquisition-bi/"
highlights:
  - "Expected vs. realized contribution at 30, 90, 180, and 365 days"
  - "Dashboards for budget reviews and daily campaign monitoring"
  - "Tested on 5,000 synthetic customers"
featured: true
order: 1
draft: false
---

## Problem

How should a digital bank decide where to invest its customer acquisition budget?

Signups and revenue return on ad spend tell only part of the story. Two groups of customers can generate similar revenue and still contribute very different amounts once funding, servicing, rewards, and credit losses are counted. Timing matters too: a customer acquired last month has had less time to generate value than one acquired a year ago.

## Contribution

Team course project for MIS 636 at Stevens Institute of Technology. I defined the business objective and designed the end-to-end reporting workflow, from acquisition and financial data to cohort metrics and dashboards.

## Approach

The prototype follows a customer from campaign spend to the value they generate:

1. **Connect spend to customers:** links campaign spend, marketing touches, signups, and product accounts. Each signup is credited to the last eligible touch in the previous 30 days, and signups that can't be matched stay visible as unknown.
2. **Measure realized contribution:** turns activity across savings, debit cards, credit cards, personal loans, and mortgages into recognized revenue less attributable costs. Acquisition spend is tracked separately, and deposits and loan principal don't count as earnings.
3. **Preserve the expectation:** records a rule-based estimate of first-year contribution using only what was known at signup. That estimate stays fixed as real activity comes in, so expected and realized contribution can be compared fairly.
4. **Compare cohorts at the same age:** evaluates every cohort at 30, 90, 180, and 365 days. Without this, older cohorts would look better simply because they have had more time. Cohorts that haven't reached a checkpoint are shown as pending, not as zero.

The results feed two dashboards:

- **Strategic Acquisition Performance** helps growth leaders review budgets, with acquisition cost, payback, and contribution by channel and signup cohort.
- **Operational Campaign Monitoring** helps marketing teams track spend against plan, signups, cost per signup, and activation, with missing inputs flagged before the charts.

[Explore the live dashboards](https://gabrielreynosoromero.com/customer-acquisition-bi/).

## Supported results

All acquisition and financial records are synthetic: 5,000 customers with signups from January 2025 through June 2026. The prototype tests whether reporting is traceable and reconciles, not which channels work best.

- All 329 controlled comparisons matched independently calculated expectations.
- All 26 analytical output files were reproduced on a clean rerun.
- Testing found a refund linked to the wrong account that incorrectly cleared a customer's activation, even though the financial totals still reconciled. After the correction, all 10 refund regression cases passed.

## Limitations

- Synthetic data can't show real channel effectiveness, and the signup estimate hasn't been tested for predictive accuracy.
- A production version would need live product data, attribution from a mobile measurement partner, and approved campaign plans.
- Deposit and funding reversals, live integrations, and production scale were not tested.
