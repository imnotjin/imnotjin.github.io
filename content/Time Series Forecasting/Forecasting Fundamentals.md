---
title: Forecasting Fundamentals
tags:
  - school
  - time-series
date: 2026-12-18
---

A **time series** is anything observed at regular intervals: hourly, daily, weekly, monthly, quarterly, yearly. **Forecasting** predicts its future values.

Examples: daily stock prices, monthly rainfall, quarterly sales, annual profits, daily gas prices, quarterly unemployment.

## A short history
- Ancient Egypt: predicting the harvest from the Nile's water level
- 17th century: first attempts at economic forecasting
- Late 1930s: modern statistical methods for economics
- 1980s and 1990s: neural networks and decision trees enter the picture
- Today: supply chains, finance, inventory, staffing, energy, healthcare, logistics, politics

## Why businesses forecast
- Set goals and plans
- Budget and allocate resources efficiently
- Anticipate changes in the market

## What can be forecast?
How predictable something is depends on:
1. How well we understand the factors that drive it
2. How much data is available
3. **Whether the forecast itself changes the outcome**

| Easy | Hard |
|---|---|
| Electricity demand, foot traffic in malls | Stock prices, climate disasters |

Stock prices are hard largely because of point 3: if a forecast says the price will rise, people buy, and the opportunity disappears.

## Forecasting methods
**Qualitative**: used when there's no data, or the data isn't relevant.
- **Delphi method**: poll experts, usually over several anonymous rounds
- **Market research**: surveys about how people will react
- **Judgmental forecasting**: managers' or experts' informed judgment

**Quantitative**: used when there's historical data and it's reasonable to assume past patterns continue.
- Time series methods ([[Exponential Smoothing ETS]], [[ARIMA and SARIMA]])
- Regression, time trends, moving averages, econometric models
- Machine learning ([[Multi-Output ML Forecasting]])

## Questions to settle early
- Forecast every product and outlet separately, or aggregate?
- **Horizon**: one month, six months, ten years?
- How often will the forecast be updated?
- Who will use it, and for what decision?
- Collect a little data and sanity-check before going deep

## Basic steps
1. **Problem definition**: who needs the forecast and how will it be used
2. **Gather information**: data plus subject-matter expertise
3. **Exploratory analysis**: trend, seasonality, outliers ([[Time Series Components and Decomposition]])
4. **Choose and fit models**: ETS, ARIMA, Prophet, ML
5. **Use and evaluate**: [[Forecast Accuracy Metrics]], [[Backtesting and Time Series Cross-Validation]]

This lines up with **CRISP-DM**, the standard data mining process: business understanding, data understanding, data preparation, modeling, evaluation, deployment.

### The cooking analogy
| Cooking | Forecasting / ML project |
|---|---|
| Ingredients | Data |
| Prep (trimming, marinating) | Data engineering (cleaning, feature engineering) |
| Technique (Neapolitan, Sicilian) | Method (regression, classification, time series) |
| Utensils (oven, stone) | Technology (Python, R, cloud) |
| Chef | People (data scientists, ML engineers, subject-matter experts) |

## Things to keep in mind
- **"All models are wrong, but some are useful."** (George Box)
- Forecasts assume the future resembles the past. Sometimes it doesn't.
- One-off events (COVID-19) are nearly impossible to account for
- Forecasts ignore **coevolution**: people react to the forecast and change the future

## The Python toolkit
| Job | Libraries |
|---|---|
| ETL | pandas, numpy, SQLAlchemy, APIs |
| Statistical models | statsmodels, pmdarima |
| Machine learning | scikit-learn, XGBoost; deep learning with TensorFlow, Keras, PyTorch |
| Visualization | matplotlib, seaborn, plotly |
| Apps and dashboards | Flask, Django, Streamlit |
