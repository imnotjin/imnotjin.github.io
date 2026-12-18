---
title: Multicollinearity and VIF
tags:
  - school
  - statistics
  - machine-learning
date: 2026-12-18
---

## Multicollinearity
Two or more **independent variables are highly correlated with each other**, so one can be predicted from the others. Examples: height and weight; mileage and a used car's price; study time and leisure time.

Intuition: if someone always eats chips while watching TV and gets happier, you can't tell whether the chips or the TV made them happy, because the two always move together.

### Why it's a problem
- Coefficients become **unstable** and their standard errors balloon; small data changes flip signs
- You **can't separate** each predictor's individual effect
- Prediction accuracy can be fine; **interpretation** suffers most

## Variance Inflation Factor (VIF)
For predictor $j$, regress it on all the other predictors and take that regression's $R^2_j$:
$$\text{VIF}_j = \frac{1}{1 - R^2_j}$$

| VIF | Reading |
|---|---|
| 1 | No correlation with the other predictors |
| 1 to 5 | Moderate, usually fine |
| > 5 (some use > 10) | Problematic multicollinearity |

```python
from statsmodels.stats.outliers_influence import variance_inflation_factor
X = df[features]
vif = pd.DataFrame({'feature': X.columns,
                    'VIF': [variance_inflation_factor(X.values, i) for i in range(X.shape[1])]})
```
Compute VIF on the predictors only (not the target), and add a constant column if your predictors aren't centered.

## Fixing it
- **Drop** the highest-VIF variable, recompute, repeat (stepwise VIF selection)
- **Combine** correlated variables (an index, or PCA)
- Use **regularization**: Ridge handles collinearity; Lasso picks one from a correlated group
- Tree models are less bothered for prediction, but feature importance gets split across correlated features

Related: [[Feature Engineering for Time Series]], [[VAR and SARIMAX]]
