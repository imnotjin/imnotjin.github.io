---
title: Forecast Accuracy Metrics
tags:
  - school
  - time-series
  - machine-learning
date: 2026-12-18
---

Errors: $e_t = y_t - \hat{y}_t$. Called **residuals** on training data and **forecast errors** on held-out data. Always judge models on **out-of-sample** errors.

## The core three
| Metric | Formula | Units | Notes |
|---|---|---|---|
| **MAE** | $\frac{1}{n}\sum \lvert e_t \rvert$ | Same as data | Robust to the occasional large miss; easy to explain |
| **RMSE** | $\sqrt{\frac{1}{n}\sum e_t^2}$ | Same as data | Squares errors, so **big misses are penalized heavily**. RMSE ≥ MAE always. |
| **MAPE** | $\frac{100}{n}\sum \left\lvert \frac{e_t}{y_t} \right\rvert$ | % | Scale-free and easy for non-technical audiences |

## Other options
| Metric | Why use it |
|---|---|
| **MSE** | RMSE without the root; what many models minimize |
| **sMAPE** | Symmetric MAPE; bounded and less lopsided |
| **MASE** | Scaled by the naive forecast's error. **< 1 beats the naive forecast**. Works across series with different scales. |
| **R²** | Share of variance explained; less meaningful for forecasts |
| **Bias / ME** | Mean signed error. Shows systematic over- or under-forecasting. |

### MAPE pitfalls
- **Undefined when an actual is 0**, and explodes near 0
- **Asymmetric**: over-forecasts can be penalized without limit, under-forecasts cap at 100%
- Meaningless for data without a true zero (temperature in °C)

## Which to pick
- Big errors are disproportionately costly (stockouts, outages): **RMSE**
- Every unit of error costs the same: **MAE**
- Reporting to a business audience: **MAPE** (if no zeros) or MASE
- Comparing across series with different scales: **MASE** or MAPE

## Code
```python
from sklearn.metrics import mean_absolute_error, mean_squared_error
import numpy as np

def metrics(actual, pred):
    return {'MAE':  mean_absolute_error(actual, pred),
            'RMSE': np.sqrt(mean_squared_error(actual, pred)),
            'MAPE': np.mean(np.abs((actual - pred) / actual)) * 100}
```

## Residual diagnostics
Beyond a single number, look at the residuals:
- Line plot: no pattern, centered on zero
- Histogram / density / Q-Q plot: roughly normal (matters for prediction intervals)
- ACF: no significant spikes, i.e. [[White Noise]]

Patterned residuals mean the model left signal on the table.

Related: [[Backtesting and Time Series Cross-Validation]]
