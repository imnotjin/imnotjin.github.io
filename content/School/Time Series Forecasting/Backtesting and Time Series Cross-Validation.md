---
title: Backtesting and Time Series Cross-Validation
tags:
  - school
  - time-series
  - machine-learning
date: 2026-12-18
---

## Why ordinary k-fold fails
K-fold cross-validation shuffles data into folds, so some folds **train on the future and test on the past**. With time series that:
- **leaks future information** into training
- ignores the dependence between neighboring observations
- produces optimistic scores that won't hold up in production

The fix is to **respect time order**: always train on the past and test on what comes after.

## Backtesting
Simulate how the model would have performed if you'd used it historically. Fit on data up to a cutoff, forecast the next horizon, compare to what actually happened, move the cutoff forward, repeat.

Example: 12-month forecasts backtested over four windows
```
train ... Jun 2004 | test Jul 2004 - Jun 2005
train ... Jun 2005 | test Jul 2005 - Jun 2006
train ... Jun 2006 | test Jul 2006 - Jun 2007
train ... Jun 2007 | test Jul 2007 - Jun 2008
```
Average the errors across windows ([[Forecast Accuracy Metrics]]) and also look at their **spread**: a model that's good in one window and terrible in another is risky.

### Expanding vs sliding windows
| | Training set | Use when |
|---|---|---|
| **Expanding** | Grows: always starts at the beginning | Older data is still relevant |
| **Sliding / rolling** | Fixed length, moves forward | The process changes over time; old data misleads |

## TimeSeriesSplit (scikit-learn)
An expanding-window splitter for ML models.
```python
from sklearn.model_selection import TimeSeriesSplit
tscv = TimeSeriesSplit(n_splits=5)            # optional: test_size=12, gap=...
for train_idx, test_idx in tscv.split(X):
    model.fit(X.iloc[train_idx], y.iloc[train_idx])
    preds = model.predict(X.iloc[test_idx])
```
- `max_train_size` turns it into a sliding window
- `gap` leaves space between train and test, useful when features look ahead (e.g. multi-step targets) to avoid overlap leakage

## Model selection workflow
1. Make a shortlist: naive, seasonal naive, [[Exponential Smoothing ETS]], [[ARIMA and SARIMA]], ML models
2. Backtest all of them on the **same** windows
3. Plot forecasts against actuals per window, and compare error tables
4. Pick **one** model based on backtest performance (plus simplicity and explainability), then refit on all the data to forecast the real future

> Always include a **naive baseline** (next value = last value). A fancy model that can't beat it isn't worth deploying.

Backtest results are also the most persuasive evidence when you're pitching a forecasting product: "here's how it would have done over the last four years." See [[Product Discovery Frameworks]].
