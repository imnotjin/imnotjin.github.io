---
title: VAR and SARIMAX
tags:
  - school
  - time-series
  - statistics
date: 2026-12-18
---

Univariate models (ETS, ARIMA) forecast a series from its own past. **Multivariate** models also use other series.

## Exogenous vs endogenous
- **Endogenous** variable: determined **inside** the model; it depends on other variables in the system
- **Exogenous** variable: determined **outside** the model; it influences the system but isn't influenced back

## SARIMAX
**S**easonal **ARIMA** with e**X**ogenous regressors: a [[ARIMA and SARIMA|SARIMA]] model plus outside predictors.
- The relationship is **one-way**: predictors affect the target, not the reverse
- To forecast, you need **future values of the exogenous variables**, which you either know (holidays, planned prices) or have to forecast separately

```python
from statsmodels.tsa.statespace.sarimax import SARIMAX
m = SARIMAX(train['o3_aqi'], exog=train[['so2_mean']],
            order=(1, 1, 1), seasonal_order=(1, 1, 1, 12)).fit()
m.forecast(12, exog=test[['so2_mean']])
```

## VAR: vector autoregression
For when variables **affect each other** (feedback). Example: consumption drives income, and income drives consumption.

- All variables are treated **symmetrically**, all endogenous
- Each variable is a linear function of **its own lags and the lags of every other variable**

VAR(1) with three variables:
$$
\begin{aligned}
x_{1,t} &= c_1 + \phi_{11} x_{1,t-1} + \phi_{12} x_{2,t-1} + \phi_{13} x_{3,t-1} + \varepsilon_{1,t} \\
x_{2,t} &= c_2 + \phi_{21} x_{1,t-1} + \phi_{22} x_{2,t-1} + \phi_{23} x_{3,t-1} + \varepsilon_{2,t} \\
x_{3,t} &= c_3 + \phi_{31} x_{1,t-1} + \phi_{32} x_{2,t-1} + \phi_{33} x_{3,t-1} + \varepsilon_{3,t}
\end{aligned}
$$

### Levels vs differences
- Series stationary: fit a **VAR in levels**
- Series non-stationary: difference first, fit a **VAR in differences**, then **un-difference** (cumulative sum from the last real value) to get forecasts back on the original scale

```python
from statsmodels.tsa.api import VAR
res = VAR(train_diff).fit(6)                       # or .fit(maxlags=12, ic='aic')
fc = res.forecast(train_diff.values[-res.k_ar:], steps=12)
```
Parameters grow fast (k variables × k × p lags), so keep the number of variables small.

## Which one?
| Situation | Model |
|---|---|
| Single series | ETS, ARIMA |
| Target plus one-way drivers you can know or forecast | SARIMAX |
| Several series that drive each other | VAR |
| Many features, non-linear effects | [[Multi-Output ML Forecasting]] |

Before adding predictors, check them with [[Multicollinearity and VIF]] and watch for [[Spurious Correlation]].
