---
title: Time Series Data Preparation in Python
tags:
  - school
  - time-series
  - python
date: 2026-12-18
---

Practical pandas steps before any modeling. Examples use daily stock prices from `yfinance`.

## Getting the data
```python
import yfinance as yf, datetime as dt
df = yf.download(['MSFT', 'SPY'], start=dt.date(2014, 1, 1), end=dt.date.today())
df.columns = df.columns.map('_'.join)      # flatten MultiIndex columns -> Close_MSFT
df = df[['Close_MSFT', 'Close_SPY']]
df.index = pd.to_datetime(df.index)
```
A DataFrame is just a table with an index. For time series, make the index a `DatetimeIndex`.

## Basic EDA
```python
df.describe()          # spread, skew hints
df.boxplot()
df.isnull().sum()      # missing values
```

## Finding gaps
Trading data skips weekends and holidays. Find the missing dates by comparing against a full calendar:
```python
pd.date_range('2014-01-01', dt.date.today()).difference(df.index)
df_full = df.reindex(pd.date_range('2014-01-01', dt.date.today()))   # gaps become NaN
```

## Imputing missing values
Dropping rows breaks the time order, so it's usually better to **fill** them.

| Method | pandas | Good for |
|---|---|---|
| Mean / median | `fillna(s.mean())` | Rarely right for trending data; it drags values toward the middle |
| **Forward fill (LOCF)** | `ffill()` | Prices (carry Friday's close through the weekend) |
| Back fill (NOCB) | `bfill()` | Gaps at the start of a series |
| **Linear interpolation** | `interpolate('linear')` | Smooth series with short gaps |
| **Spline interpolation** | `interpolate('spline', order=k)` | Smooth curves |

```python
df_full['MSFT'] = df_full['Close_MSFT'].interpolate(method='spline', order=1,
                                                    limit=10, limit_direction='both')
```
> Mean or median imputation on a trending stock price is a bad idea. A 2014 gap filled with the all-time average would be wildly off.

## Resampling
Changing the frequency of observations.
- **Downsampling**: to a lower frequency (daily to monthly). Pick the summary statistic carefully: mean, median, last, sum.
- **Upsampling**: to a higher frequency (monthly to daily). Requires interpolation.

```python
monthly = df_full.resample('MS').median()     # MS = month start
# same as df_full.groupby(pd.Grouper(freq='MS')).median()
```
Why resample: the problem needs a different frequency (predict monthly from daily data), it reduces noise, or it adds features at several time scales.

## Outliers
Box plots by year and by month are a quick visual check (see [[Time Series Components and Decomposition]]). Other options: IQR rule, Isolation Forest, Local Outlier Factor, DBSCAN, the PyOD library.

## Train/test split
**Never shuffle a time series.**
```python
from sklearn.model_selection import train_test_split
train, test = train_test_split(monthly, test_size=12, shuffle=False)   # last 12 months as test
```
Better still, backtest over several windows: [[Backtesting and Time Series Cross-Validation]].

## Exporting
```python
results.to_csv('forecast.csv')
results.to_excel('forecast.xlsx')
```
