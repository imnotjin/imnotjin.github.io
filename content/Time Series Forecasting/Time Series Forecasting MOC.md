---
title: Time Series Forecasting MOC
tags:
  - school
  - moc
  - time-series
date: 2026-12-18
---

A map of my notes on time series analysis and forecasting, roughly in the order you'd use them on a real project.

## Foundations
- [[Forecasting Fundamentals]]
- [[Time Series Components and Decomposition]]
- [[White Noise]]
- [[Autocorrelation ACF and PACF]]
- [[Stationarity and Differencing]]
- [[Spurious Correlation]]

## Preparing the data
- [[Time Series Data Preparation in Python]]

## Statistical models
- [[Exponential Smoothing ETS]]
- [[ARIMA and SARIMA]]
- [[VAR and SARIMAX]]

## Machine learning approach
- [[Feature Engineering for Time Series]]
- [[Multicollinearity and VIF]]
- [[Multi-Output ML Forecasting]]

## Evaluating forecasts
- [[Forecast Accuracy Metrics]]
- [[Backtesting and Time Series Cross-Validation]]

## Turning a forecast into a product
- [[Product Discovery Frameworks]]

> **Where does time series forecasting sit?** It's usually drawn as AI > machine learning > time series, but most of the classic toolkit (ETS, ARIMA, VAR) comes from **statistics and econometrics**, not ML. Machine learning is one way to forecast, not the parent of forecasting. So these notes are tagged `statistics/time-series/...`, and only the ML-based ones also get `ai/machine-learning/...`.
