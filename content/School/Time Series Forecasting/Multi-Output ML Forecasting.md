---
title: Multi-Output ML Forecasting
tags:
  - school
  - time-series
  - machine-learning
date: 2026-12-18
---

Using standard ML regressors to forecast **several future steps at once**, e.g. each of the next 12 months, with many input features.

## Framing the problem
| Question | Shape |
|---|---|
| "What drives the **average** of the next 12 months?" | Multi-input, **single output** |
| "Predict **each** of the next 12 months" | Multi-input, **multi-output** |

### Turning a series into a supervised dataset
For each time t: inputs are features known at t ([[Feature Engineering for Time Series]]); outputs are the values at t+1 ... t+12.
```python
H = 12
for h in range(1, H + 1):
    df[f'y_t+{h}'] = df['y'].shift(-h)          # future targets
df = df.dropna()                                  # last H rows have no complete target
X = df[feature_cols]
Y = df[[f'y_t+{h}' for h in range(1, H + 1)]]
```
Single-output version (each row's target is the average of the **next** 12 months):
```python
df['target'] = df['y'].shift(-1).rolling(12).mean().shift(-11)
# shift(-1): row t holds y[t+1]; rolling(12): averages y[t-10..t+1]; shift(-11): moves that window to y[t+1..t+12]
```

## Multi-output regression
Most regressors predict **one** number. Multi-output regression predicts several (a coordinate pair, or a multi-step forecast).

- **Natively multi-output**: `LinearRegression`, `DecisionTreeRegressor`, `RandomForestRegressor`, `KNeighborsRegressor`
- **Not native** (e.g. `GradientBoostingRegressor`, `SVR`, `XGBRegressor`): wrap them in `MultiOutputRegressor`, which fits **one model per output** (the "direct" multi-step strategy)

```python
from sklearn.multioutput import MultiOutputRegressor
from sklearn.ensemble import RandomForestRegressor, GradientBoostingRegressor
from xgboost import XGBRegressor

models = {
    'RF':  RandomForestRegressor(random_state=0),                    # native
    'GBR': MultiOutputRegressor(GradientBoostingRegressor()),
    'XGB': MultiOutputRegressor(XGBRegressor()),
}
```

## Comparing models properly
Use time-ordered cross-validation, never random k-fold:
```python
from sklearn.model_selection import TimeSeriesSplit, cross_val_score
tscv = TimeSeriesSplit(n_splits=5)
for name, m in models.items():
    s = cross_val_score(m, X, Y, cv=tscv, scoring='neg_mean_absolute_error')
    print(name, -s.mean(), s.std())
```
**Why `neg_`?** scikit-learn always **maximizes** scores. Negating an error makes "higher is better" true for every metric. Flip the sign back when reporting.

See [[Backtesting and Time Series Cross-Validation]].

## Ensemble methods in brief
- **Bagging** (e.g. Random Forest): train many deep trees on bootstrap samples and average them. Mainly reduces **variance**.
- **Boosting** (Gradient Boosting, XGBoost): train shallow trees **sequentially**, each fixing the previous ones' errors. Mainly reduces **bias**; needs tuning to avoid overfitting.

## Explainability (XAI)
"What are the leading indicators?" is answered with variable importance:
- `model.feature_importances_` (impurity-based; biased toward high-cardinality features)
- **Permutation importance**: how much the score drops when a feature is shuffled
- **SHAP** values: per-prediction contributions

## Caveats
- Tree models **can't extrapolate** beyond the target range seen in training, so strong trends need to be removed first (difference or detrend) or modeled with a linear component
- Statistical models ([[ARIMA and SARIMA]], [[Exponential Smoothing ETS]]) are strong baselines and often win on small datasets. Always compare against them.
