---
title: Feature Engineering for Time Series
tags:
  - school
  - time-series
  - machine-learning
date: 2026-12-18
---

To use regular ML models (random forests, gradient boosting) on a time series, you turn the series into a **supervised learning table**: each row holds features known at time t, and the target is a future value. The features carry the time structure the model can't see on its own.

## Useful predictors
### Lags and rolling statistics
```python
df['lag_1']  = df['y'].shift(1)
df['lag_12'] = df['y'].shift(12)
df['roll_mean_3'] = df['y'].shift(1).rolling(3).mean()   # shift first to avoid leakage
```

### Decomposition components
Trend, seasonal, and residual columns from [[Time Series Components and Decomposition]] as separate features.

### Calendar dummy variables
Month, quarter, day of week, holiday flags, known outlier periods.
> **Dummy variable trap**: for k categories, use **k − 1** dummies (`pd.get_dummies(..., drop_first=True)`). The k-th is implied, and including it creates perfect collinearity in linear models.

### Fourier terms
Pairs of sine and cosine waves at the seasonal frequency and its harmonics. They capture seasonality with **fewer columns** than dummies, which matters for **long seasonal periods** (52 weeks, 365 days). For short periods like quarters, dummies are fine.

### Cyclical encoding
Month 12 and month 1 are adjacent, but as numbers they're 11 apart. Map cyclical features onto a circle:
$$x_{\sin} = \sin\left(\frac{2\pi x}{\max x}\right),\quad x_{\cos} = \cos\left(\frac{2\pi x}{\max x}\right)$$
```python
df['month_sin'] = np.sin(2 * np.pi * df.index.month / 12)
df['month_cos'] = np.cos(2 * np.pi * df.index.month / 12)
```
Works for hours, weekdays, months, seasons, and other wrap-around features.

### Other series (exogenous drivers)
E.g. other pollutants when predicting ozone, or economic indicators when predicting a stock. Make sure they'd be **known at prediction time**.

## Avoiding leakage
Every feature in a row must be computable from information **available at that time**. `shift()` before `rolling()`, and never compute scalers or decompositions on the full series (including the test period) before splitting.

## Feature selection
**Why bother**: less overfitting, better accuracy, avoids the curse of dimensionality, faster training and prediction, easier to explain, cheaper to store.

**How**:
- [[Multicollinearity and VIF]]: drop redundant predictors
- **Lasso** regression: shrinks useless coefficients to exactly zero
- **PCA**: combine correlated features into fewer components (at the cost of interpretability)
- **RFE** (recursive feature elimination)
- Tree-based **feature importance** and SHAP values (see [[Multi-Output ML Forecasting]])

> Not recommended: eyeballing scatterplots or pairwise correlations. They can't show a predictor's effect once others are accounted for, and trending series correlate spuriously ([[Spurious Correlation]]).
