# 🇰🇪 Kenya Mobile Money Analytics Dashboard

An interactive analytics application exploring Kenyan mobile money transaction data. This project combines Python-based data analysis, statistical exploration, data visualisation and frontend engineering to transform transaction records into meaningful business insights.

## 📌 Project Overview

Mobile money plays a significant role in Kenya's financial ecosystem. This project aims to explore transaction activity, customer behaviour, transaction outcomes and usage patterns through an interactive analytics dashboard.

The objective is to build an application that makes financial transaction data easier to understand through meaningful metrics, interactive charts, filters and detailed transaction records.

## 🎯 Project Objectives

- Explore and understand a Kenyan mobile money transaction dataset.
- Clean, validate and prepare data for analysis.
- Identify transaction trends, patterns and anomalies.
- Analyse transaction outcomes, channels, customer behaviour and geographic distributions.
- Apply statistical techniques to extract meaningful insights.
- Develop interactive and responsive data visualisations.
- Build a modern analytics dashboard using Next.js and Recharts.
- Present analytical findings accurately and distinguish observations from predictions.

## 📂 Dataset Overview

**Working dataset:** Kenya Mobile Money Transactions CSV.

The initial dataset review identified the following categories of information. Exact column names, data types, record counts and data quality will be verified during exploratory data analysis.

### Customer Information
- `customer_id`
- `customer_name`
- `gender`
- `age`
- `county`
- `phone_number`

### Transaction Information
- `transaction_id`
- `transaction_timestamp`
- `channel`
- `transaction_type`
- `merchant_category`
- `device_type`

### Financial Information
- `amount_kes`
- `transaction_fee_kes`
- `balance_after_kes`

### Transaction Outcomes
- `status`

The original dataset will be preserved separately from cleaned and processed datasets.

**Data privacy:** Customer identifiers and phone numbers must not be exposed in public dashboards, reports or Git commits. Dataset provenance, licensing and whether records are synthetic or real must be verified before publishing data-derived materials.

## 🔍 Planned Data Analysis

### 1. Data Understanding and Preparation
- Inspect dataset dimensions and structure.
- Identify data types and inconsistent values.
- Detect missing values and duplicate records.
- Investigate data quality issues.
- Apply appropriate missing-value handling techniques.
- Prepare data for analysis.

### 2. Exploratory Data Analysis (EDA)
- Transaction volume and total transaction value.
- Transaction status distribution.
- Transaction activity over time.
- Transaction channels and types.
- County-level transaction activity.
- Customer activity and spending patterns.
- Transaction fees and balance patterns.

### 3. Statistical Analysis
- Measures of central tendency: mean, median and mode.
- Measures of dispersion: variance, standard deviation and range.
- Data distributions and outlier detection.
- Correlation and relationships between numerical variables.
- Basic anomaly investigation.
- Introductory predictive analysis where appropriate.

### 4. Data Visualisation
- Time-series analysis.
- Transaction status distributions.
- Comparative transaction analysis.
- Customer behaviour visualisation.
- Geographic comparisons.
- Interactive charts and analytical summaries.

## 📊 Planned Dashboard Features

| Feature | Description |
|---|---|
| Transaction Overview | Key transaction performance indicators |
| Transaction Trends | Transaction activity over time |
| Transaction Status | Successful, failed and reversed transactions |
| Channel Analysis | Comparison of transaction channels |
| Customer Analysis | Customer activity and spending patterns |
| County Analysis | Geographic transaction comparisons |
| Financial Analysis | Transaction amounts, fees and balances |
| Transaction Records | Searchable and filterable transaction table |
| Analytical Insights | Findings derived from the dataset |

## 🛠️ Technology Stack

### Frontend Development
- Next.js
- React
- TypeScript
- Tailwind CSS
- Recharts
- Lucide React

### Data Analysis and Processing
- Python
- pandas
- NumPy
- Matplotlib
- Seaborn
- Jupyter Notebook

### Database and Querying
- SQL

### Development Tools
- Git and GitHub
- Visual Studio Code
- LibreOffice Calc

## 🗂️ Project Structure

```text
kenya-mobile-money-dashboard/
│
├── data/
│   ├── raw/                 # Original datasets
│   └── processed/           # Cleaned and transformed datasets
│
├── notebooks/               # Python analysis notebooks
│
├── reports/
│   └── figures/             # Analytical charts and figures
│
├── sql/                     # SQL queries and exercises
│
├── src/
│   ├── app/                 # Next.js application routes
│   ├── components/
│   │   ├── layout/           # Dashboard layout components
│   │   ├── dashboard/        # KPI cards and dashboard sections
│   │   ├── charts/           # Reusable chart components
│   │   └── ui/               # Reusable interface elements
│   │
│   ├── data/                 # Frontend sample data
│   ├── lib/                  # Shared utilities
│   └── types/                # TypeScript interfaces and types
│
├── .gitignore
├── package.json
├── README.md
└── tsconfig.json
```

## 🚀 Development Roadmap

- [ ] Complete Recharts learning and chart exercises.
- [ ] Set up the Python analysis environment.
- [ ] Load and inspect the original dataset.
- [ ] Perform exploratory data analysis.
- [ ] Identify and handle missing values and duplicates.
- [ ] Clean and prepare the dataset.
- [ ] Conduct statistical analysis.
- [ ] Identify and document meaningful insights.
- [ ] Develop reusable dashboard components.
- [ ] Implement interactive charts and KPI cards.
- [ ] Add filters, search, sorting and pagination.
- [ ] Integrate analytical data into the frontend.
- [ ] Learn and implement secure REST API consumption.
- [ ] Test responsiveness, accessibility and performance.
- [ ] Deploy and document the completed application.

## 🔐 Analytical and Data Quality Principles

- Preserve the original dataset.
- Never assume missing values represent zero.
- Select imputation methods based on the meaning and distribution of the data.
- Avoid exposing personal or sensitive customer information.
- Validate calculations before presenting dashboard metrics.
- Do not infer causation from correlation.
- Clearly distinguish historical findings from predictive estimates.
- Document assumptions and limitations.

## 📍 Project Status

**Current Phase:** Frontend foundations and data visualisation preparation.

Python-based data exploration, cleaning and analysis will follow before the main dashboard implementation.

## 🎓 Learning Outcomes

This project is intended to demonstrate practical skills in:

- Frontend development and responsive interface design.
- Data analysis and exploratory data analysis.
- Statistical reasoning and interpretation.
- Data visualisation and dashboard engineering.
- Structured data handling.
- SQL and database fundamentals.
- Analytical communication and technical documentation.

---

**Built as a practical learning and portfolio project focused on making Kenyan mobile money data understandable, accessible and useful.**