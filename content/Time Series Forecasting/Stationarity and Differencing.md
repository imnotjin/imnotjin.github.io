---
title: Stationarity and Differencing
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

## Definition
A series is **stationary** if its statistical properties don't depend on *when* you look at it. Formally, for every $s$, the distribution of $(y_t, \dots, y_{t+s})$ doesn't depend on $t$.

In practice, a stationary series:
1. looks roughly horizontal (no long-term trend)
2. has constant variance
3. has constant **autocovariance**: the relationship between observations k apart stays the same over time

- Series with **trend or seasonality are not stationary**
- **White noise is stationary** (see [[White Noise]])
- A cyclic series with no trend can be stationary, because the cycles have no fixed period

## Why it matters
ARIMA assumes stationarity. The intuition: to forecast, you need something that will be the **same tomorrow** as today. If the mean and variance keep drifting, the past tells you little. Stationarity strips out trend and seasonality so the model can focus on the stable autocorrelation structure.

## Spotting non-stationarity
- **Time plot**: visible trend, seasonality, or changing spread
- **ACF**: stationary data drops to zero quickly; non-stationary data decays **slowly**, and $r_1$ is often large and positive
- **Unit root tests** (below)

## Unit root tests
| Test | Null hypothesis (H₀) | p ≤ 0.05 means |
|---|---|---|
| **ADF** (Augmented Dickey-Fuller) | **Non-stationary** (has a unit root) | Reject H₀: **stationary** |
| **KPSS** | **Stationary** | Reject H₀: **non-stationary** |

> The two tests have **opposite** nulls. Running both is a good cross-check.

ADF in Python:
```python
from statsmodels.tsa.stattools import adfuller
stat, pvalue, *_ = adfuller(series.dropna())
# more negative stat and p <= 0.05 -> stationary
```

## Differencing
Differencing stabilizes the **mean** by removing changes in level, which removes trend (and, seasonally, seasonality).

**First difference**
$$y'_t = y_t - y_{t-1}$$
The result has T − 1 values.

**Second difference** (rarely needed; almost never go past 2)
$$y''_t = y'_t - y'_{t-1}$$

**Seasonal difference** ($m$ = seasons per year: 12 for monthly, 4 for quarterly)
$$y'_t = y_t - y_{t-m}$$

```python
series.diff()        # first difference
series.diff(12)      # seasonal difference, monthly data
series.diff(12).diff()
```

### Tips
- **Logs (or Box-Cox) stabilize the variance**; differencing stabilizes the mean. Often you do both.
- When applying both seasonal and first differences, order doesn't matter mathematically. **If seasonality is strong, seasonally difference first**, because that alone may make the series stationary.
- Keep differences **interpretable**. A first difference is the change from one period to the next; a seasonal difference is the change from one year to the next. Something like a lag-3 difference on yearly data has no sensible meaning.
- Differencing is the **"I" (integrated)** in [[ARIMA and SARIMA]]: d is the number of first differences, D the number of seasonal ones.
- Differencing before checking correlations also avoids [[Spurious Correlation]].
