---
title: White Noise
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

A **white noise** series has:
1. **Zero mean**
2. **Constant variance**
3. **No autocorrelation**: no relationship between an observation and its lags

$$y_t = \varepsilon_t,\quad \varepsilon_t \sim \text{i.i.d.}(0, \sigma^2)$$

## Why it matters
1. **Predictability**: white noise is pure randomness. If your series is white noise, there's nothing to model, and the best forecast is the mean.
2. **Model diagnostics**: a real series is signal + noise. A good model captures all the signal, so its **residuals should be white noise**. If they aren't, there's still structure the model missed and it can be improved.

## Is it white noise? Probably not if...
- the mean isn't zero
- the mean changes over time (trend)
- the variance changes over time
- values correlate with their lags

## How to check
- **Line plot**: look for a changing mean, changing variance, or obvious patterns
- **Summary statistics**: mean near 0? Compare variance across chunks of the series.
- **ACF plot**: nearly all bars should sit inside the ±1.96/√N band (see [[Autocorrelation ACF and PACF]])
- **Ljung-Box test** on residuals: a large p-value is consistent with white noise

```python
from random import gauss, seed
import pandas as pd
from statsmodels.graphics.tsaplots import plot_acf

seed(1)
wn = pd.Series([gauss(0.0, 1.0) for _ in range(1000)])
wn.describe()          # mean about 0, std about 1
plot_acf(wn, lags=30)  # no significant spikes
```

## White noise vs stationary
They're easy to confuse.

| | White noise | Stationary |
|---|---|---|
| Mean | Zero | Constant (not necessarily zero) |
| Variance | Constant | Constant |
| Autocorrelation | **None** | **Allowed**, as long as it's stable over time |

**All white noise is stationary, but not all stationary series are white noise.** A stationary series can have patterns (like an AR process) that you can forecast. See [[Stationarity and Differencing]].
