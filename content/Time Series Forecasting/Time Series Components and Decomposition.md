---
title: Time Series Components and Decomposition
tags:
  - school
  - time-series
date: 2026-12-18
---

## The components
| Component | Meaning | Example |
|---|---|---|
| **Trend** | Long-term upward or downward movement | Stock market rising over decades |
| **Seasonality** | Regular pattern repeating at a **fixed, known** period | Ice cream sales peaking every summer |
| **Cyclical** | Rises and falls over **irregular, longer** periods | Business cycles, recessions |
| **Residual / error** | Whatever's left over | Random noise |

> Seasonal vs cyclical: seasonality has a fixed period (12 months, 7 days). Cycles don't, and usually last longer than a year.

## Additive vs multiplicative
**Additive**: components add up.
$$y_t = T_t + S_t + R_t$$
- Additive trend is **linear**
- Additive seasonality has the **same width and height** every cycle

**Multiplicative**: components multiply.
$$y_t = T_t \times S_t \times R_t$$
- Multiplicative trend is **curved** (exponential-looking)
- Multiplicative seasonality **grows or shrinks** with the level of the series. Swings get bigger as the series gets bigger.

Trend and seasonality can each be either. Taking logs turns multiplicative into additive: $\log y_t = \log T_t + \log S_t + \log R_t$.

Quick visual test: if the seasonal swings fan out as the series climbs, it's multiplicative.

## Decomposition in Python
```python
import statsmodels.api as sm

res = sm.tsa.seasonal_decompose(series, model='additive', period=12,
                                extrapolate_trend='freq')
res.plot()
trend, seasonal, resid = res.trend, res.seasonal, res.resid
```
- `period=12` for monthly data with a yearly pattern
- `extrapolate_trend='freq'` fills the NaNs that the moving-average trend leaves at both ends
- Plot a histogram of `resid`. It should look like centered noise (see [[White Noise]]).

The decomposed pieces are also useful **features** for ML models (see [[Feature Engineering for Time Series]]).

## Other EDA plots
- **Box plots by year**: shows level and spread changing over time
- **Box plots by month**: shows seasonality, but only after you remove the trend. On raw prices, the trend hides it. Plot **percentage returns** by month instead.
- **Log-scale plots**: if boxes stay the same height on a log axis, *percentage* volatility is constant even though dollar swings grow
- **ACF plots**: trend and seasonality show up as distinctive shapes (see [[Autocorrelation ACF and PACF]])

Related: [[Exponential Smoothing ETS]] (models trend and seasonality directly)
