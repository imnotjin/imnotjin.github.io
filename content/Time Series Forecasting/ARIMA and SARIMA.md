---
title: ARIMA and SARIMA
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

**ARIMA** = **A**uto**R**egressive **I**ntegrated **M**oving **A**verage. Where [[Exponential Smoothing ETS]] describes trend and seasonality, ARIMA describes the **autocorrelation** in the data. The two are complementary, and they're the most widely used forecasting families.

| Part | Parameter | Meaning |
|---|---|---|
| **AR** | p | Regress on the series' own **past values** |
| **I** | d | Number of **differences** to make it stationary |
| **MA** | q | Regress on past **forecast errors** |

## AR(p): autoregression
Multiple regression forecasts with a mix of predictors; **autoregression** forecasts with past values of the series itself.
$$y_t = c + \phi_1 y_{t-1} + \phi_2 y_{t-2} + \dots + \phi_p y_{t-p} + \varepsilon_t$$
where $\varepsilon_t$ is white noise.

## MA(q): moving average model
Uses past **forecast errors** (shocks) as predictors:
$$y_t = c + \varepsilon_t + \theta_1 \varepsilon_{t-1} + \dots + \theta_q \varepsilon_{t-q}$$
> Not the same as a **moving average smoother** (averaging nearby values to estimate the trend-cycle). The MA *model* forecasts the future; MA *smoothing* describes the past.

## I(d): integration
ARIMA requires a **stationary** series, so the series is differenced d times first. See [[Stationarity and Differencing]].

## Seasonal ARIMA (SARIMA)
$$\text{ARIMA}(p,d,q)(P,D,Q)_m$$
- lowercase: the non-seasonal part
- uppercase: the **seasonal** part (seasonal AR, seasonal differences, seasonal MA)
- m: observations per season (12 for monthly data)

With outside predictors it becomes SARIMAX: see [[VAR and SARIMAX]].

## Building an ARIMA model step by step
1. **Check stationarity**: plot, ACF, ADF test
2. **Difference** until stationary; check seasonal differencing too
3. **Hold out a validation sample** (e.g. the last 12 periods)
4. **Pick candidate p and q** from the ACF and PACF of the differenced series ([[Autocorrelation ACF and PACF]]):
   - PACF cuts off at p, ACF tails off: AR(p)
   - ACF cuts off at q, PACF tails off: MA(q)
   - both tail off: ARMA; try small combinations
5. **Fit and diagnose**: compare **AICc/AIC** (lower is better) and check that the residuals are [[White Noise]]
6. **Backtest**: out-of-sample accuracy makes the final call ([[Backtesting and Time Series Cross-Validation]])

> Keep p and q small. The plots suggest candidates; they don't prove anything.

## In Python
```python
import statsmodels.api as sm
model = sm.tsa.ARIMA(train, order=(2, 1, 1)).fit()
print(model.summary())          # coefficients, AIC, Ljung-Box, etc.
fc = model.get_forecast(12)
fc.predicted_mean, fc.conf_int(alpha=0.05)
```

### auto_arima
Searches p, d, q (and P, D, Q) stepwise and picks the lowest AIC.
```python
import pmdarima as pm
m = pm.auto_arima(train, seasonal=True, m=12, start_p=0, start_q=0,
                  stepwise=True, trace=True)
fc, ci = m.predict(n_periods=12, return_conf_int=True)
```
Handy, but **AIC rewards in-sample fit**. Still backtest the winner, and sanity-check that the chosen orders make sense.

## Reading the summary
- Coefficient p-values: is each term pulling its weight?
- **Ljung-Box**: high p-value means residuals look like white noise (good)
- **Jarque-Bera**: tests whether residuals are normal (matters for prediction intervals)
- **Heteroskedasticity**: does residual variance change over time? If so, consider a log transform.
