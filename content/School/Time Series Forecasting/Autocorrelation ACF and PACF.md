---
title: Autocorrelation, ACF, and PACF
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

**Correlation** measures the linear relationship between two variables. **Autocorrelation** measures the linear relationship between a series and **its own lagged values**: $y_t$ vs $y_{t-1}$, $y_t$ vs $y_{t-2}$, and so on.

## ACF (autocorrelation function)
A bar chart of the autocorrelation at each lag $k$ ($r_k$).

The shaded band is roughly **±1.96/√N**. Bars inside it are consistent with zero. One stray bar outside it can happen by chance; a **run** of bars is real evidence.

### Reading an ACF
| Pattern | Means |
|---|---|
| Large positive at small lags, **slowly decaying** | **Trend** (nearby points have similar values) |
| Peaks at multiples of the season (12, 24, 36...) | **Seasonality** |
| Slow decay plus a "scalloped" wave | Trend **and** seasonality |
| Drops to zero quickly | Probably **stationary** |
| Nothing significant | Probably **white noise** ([[White Noise]]) |

## PACF (partial autocorrelation function)
Autocorrelation spreads across lags: if $y_t$ relates to $y_{t-1}$, and $y_{t-1}$ relates to $y_{t-2}$, then $y_t$ and $y_{t-2}$ look related even if lag 2 adds nothing new.

The **PACF at lag k** measures the relationship between $y_t$ and $y_{t-k}$ **after removing the effects of lags 1 through k-1**.

| | ACF | PACF |
|---|---|---|
| Measures | **Total** relationship (direct + indirect) | **Direct** relationship only |

## Using them to pick ARIMA orders
The component shows a **clean cutoff in the opposite plot**:

| True process | ACF | PACF | Read the order from |
|---|---|---|---|
| **AR(p)** | Tails off | **Cuts off after lag p** | PACF gives p |
| **MA(q)** | **Cuts off after lag q** | Tails off | ACF gives q |
| **ARMA(p,q)** | Tails off | Tails off | Try a few small candidates |
| Nothing significant | | | White noise, ARMA(0,0) |

- **Cutoff**: a few early bars exceed the band, then later bars are small with no pattern
- **Tails off**: no single stopping point; bars shrink gradually or oscillate while shrinking
- Only read these plots **after** making the series stationary ([[Stationarity and Differencing]])
- The plots **suggest candidates**. Out-of-sample validation decides. See [[ARIMA and SARIMA]].

```python
from statsmodels.graphics.tsaplots import plot_acf, plot_pacf
plot_acf(series.diff().dropna(), lags=36)
plot_pacf(series.diff().dropna(), lags=36)
```
