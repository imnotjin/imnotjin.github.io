---
title: Exponential Smoothing (ETS)
tags:
  - school
  - time-series
date: 2026-12-18
---

Exponential smoothing (late 1950s) produces forecasts as **weighted averages of past observations**, with weights that **decay exponentially** as observations get older. Recent data counts most.

ETS stands for **Error, Trend, Seasonality**: the components the model describes. It's one of the two main families of time series models, alongside [[ARIMA and SARIMA]]. ETS describes trend and seasonality directly; ARIMA describes autocorrelation.

## The three levels
| Model | Handles | Parameters | statsmodels |
|---|---|---|---|
| **Simple (SES)** | Level only: no trend, no seasonality | α (level) | `SimpleExpSmoothing` |
| **Double (Holt's)** | Level + **trend** | α, β (trend) | `ExponentialSmoothing(trend=...)` |
| **Triple (Holt-Winters)** | Level + trend + **seasonality** | α, β, γ (seasonal) | `ExponentialSmoothing(trend=..., seasonal=..., seasonal_periods=m)` |

### Simple exponential smoothing
$$\hat{y}_{t+1} = \alpha y_t + (1-\alpha)\hat{y}_t, \quad 0 \le \alpha \le 1$$
- **α near 1**: reacts fast; at α = 1 the forecast is just the last observation (the naive forecast)
- **α near 0**: very smooth; leans heavily on older history
- SES forecasts are **flat**: every future period gets the same value

### Trend and seasonality types
Each can be **additive** (`'add'`) or **multiplicative** (`'mul'`), as in [[Time Series Components and Decomposition]]. A damped trend (`damped_trend=True`) flattens the trend over long horizons, which often forecasts better than projecting a line forever.

## In Python
```python
from statsmodels.tsa.api import SimpleExpSmoothing
from statsmodels.tsa.holtwinters import ExponentialSmoothing

ses = SimpleExpSmoothing(train, initialization_method='estimated').fit()        # alpha optimized
ses_02 = SimpleExpSmoothing(train, initialization_method='estimated').fit(
            smoothing_level=0.2, optimized=False)                                # fixed alpha

holt_add = ExponentialSmoothing(train, trend='add').fit()
hw_mul   = ExponentialSmoothing(train, trend='mul', seasonal='mul',
                                seasonal_periods=12).fit()

fc = hw_mul.forecast(12)
ses.params['smoothing_level']   # the fitted alpha
```
Let statsmodels **optimize** the parameters unless you have a reason not to.

## Choosing among them
- No trend, no seasonality: SES
- Trend only: Holt
- Trend and seasonality: Holt-Winters; pick multiplicative if seasonal swings grow with the level
- Compare candidates on held-out data with [[Forecast Accuracy Metrics]], ideally across several windows ([[Backtesting and Time Series Cross-Validation]])
- Check the residuals: they should look like [[White Noise]]
- A simple **average of several models' forecasts** is often more accurate than any single one
