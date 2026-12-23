---
title: "Premier League Optimization"
summary: "Implemented Newton’s method, subgradient descent, and proximal gradient from scratch in NumPy, using Premier League home-win classification to compare how the solvers converge."
category: "Optimization / Machine Learning"
technologies: ["Python", "NumPy", "Convex optimization", "Logistic regression", "Hinge loss", "Jupyter"]
repoUrl: "https://github.com/gabreyrom/premier-league-optimization"
highlights:
  - "On the hinge loss, proximal gradient neared the optimum in 1 iteration vs. 889 for subgradient descent"
  - "Each proximal step costs more because it solves a small quadratic program"
  - "20-match test set, too small for firm conclusions about accuracy"
featured: false
order: 6
draft: false
caseStudy: false
---

## Problem

How do different optimization methods behave on regularized linear classifiers, using Premier League home wins as the example?

## Contribution

Course project for MA 576 (Optimization for Data Science) at Stevens Institute of Technology.

## Approach

Newton's method is applied to logistic regression. Subgradient descent and proximal gradient are applied to the same hinge-loss objective. The data is 80 matches from the 2024/25 season, split into 60 for training and 20 for testing.

## Limitations

With 20 test matches, one match is worth 5 percentage points of accuracy, so the results are not strong evidence that recent form predicts home wins.
