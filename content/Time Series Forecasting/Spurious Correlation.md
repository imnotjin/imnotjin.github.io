---
title: Spurious Correlation
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

Two series can look strongly related just because **they both trend**. Classic example: air passenger traffic in Australia and rice production in Guinea are highly correlated. They have nothing to do with each other; both simply went up over the same years.

- Correlating **non-stationary** series can produce **spurious correlation**
- Regressing them can produce **spurious regression**
- Warning signs: a **high R²** together with **highly autocorrelated residuals**

## Demonstration
```python
import numpy as np
np.random.seed(42)
wn1, wn2 = np.random.normal(size=1000), np.random.normal(size=1000)
np.corrcoef(wn1, wn2)[0, 1]            # close to 0: unrelated

trend = np.linspace(0, 10, 1000)
np.corrcoef(wn1 + trend, wn2 + trend)[0, 1]    # close to 1: spurious!

np.corrcoef(np.diff(wn1 + trend), np.diff(wn2 + trend))[0, 1]  # back near 0
```

## The fix
**Make the series stationary before correlating or regressing**, usually by differencing (see [[Stationarity and Differencing]]). Correlate the **changes**, not the levels.

## Related caution
Picking predictors from scatterplots or pairwise correlation is unreliable for the same reason: pairwise plots can't show what happens once other predictors are accounted for. Use proper feature selection instead (see [[Feature Engineering for Time Series]], [[Multicollinearity and VIF]]).

> Correlation is not causation, and with time series, often not even correlation.
