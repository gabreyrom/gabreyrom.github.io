---
title: "Customer Dormancy & Retention Analytics"
summary: "A retail retention dashboard that uses purchase history to identify customers approaching dormancy and prioritize a limited outreach list."
category: "Customer Analytics / Retention"
technologies: ["Python", "Streamlit", "pandas", "scikit-learn", "RFM segmentation", "Gemini API"]
repoUrl: "https://github.com/gabreyrom/customer_churn_prediction_platform"
demoUrl: "https://gabriel-reynoso-customer-churn.streamlit.app"
highlights:
  - "Rule-based watchlist of customers approaching dormancy"
  - "Offline comparison of predictive models and simple baselines"
  - "36,496 invoices from 5,851 retail customers"
featured: true
order: 2
draft: false
---

## Problem

Retail customers rarely announce that they are leaving; they just stop buying. A retention team that can contact only a limited number of people needs to know who is going quiet and whom to reach first.

## Contribution

Final project for AAI 627 (Big Data Analytics for Engineering Design) at Stevens Institute of Technology: a Streamlit app for customer status and outreach, supported by a separate offline modeling study.

## Approach

**The app** uses Online Retail II, a public dataset from a UK online retailer covering December 2009 to December 2011. For any chosen date, it groups customers by the days since their last purchase. With the default 90-day threshold:

- **Engaged:** fewer than 60 days
- **Approaching dormancy:** 60 to 89 days
- **Dormant:** 90 days or more

The outreach watchlist ranks customers approaching dormancy, closest to the threshold first, with ties broken by higher past spend. It is a rule, not a prediction, and the app doesn't assign customers a predicted risk. The app also includes customer histories, RFM segments, exploratory clusters, and the option to upload a CSV.

**The offline analysis** tested whether predictive models could improve on that rule. It compared constant baselines, logistic regression, and gradient-boosted trees using weekly customer snapshots, fitting on 2010 data and comparing on later periods. The app reports these findings separately and doesn't use the models to build the watchlist.

[Open the Streamlit app](https://gabriel-reynoso-customer-churn.streamlit.app).

## Supported results

These findings are exploratory because the comparison periods were inspected more than once.

- **The simple rule held up for short lists.** For weekly lists of up to 200 customers, 91–98% of those ranked by the rule became dormant within the period studied, against 53–89% with random selection. No model added more than about 2 percentage points, so the app uses the rule.
- **Purchase history improved probability estimates, not short lists.** A model using 180 days of history gave the most accurate probabilities at 60 and 90 days.
- **The rule is a late warning.** A weekly list of 200 captured 72.3% of dormancy events about 7 days ahead, but none 60 days ahead.

## Limitations

- Nothing here shows that contacting customers reduces churn. That would require a randomized test.
- The data covers one UK retailer from 2009 to 2011, and many of its customers were wholesalers.
- Dormancy is a status, not a permanent exit: a dormant customer may buy again.
- No untouched later period was available to validate the models.
