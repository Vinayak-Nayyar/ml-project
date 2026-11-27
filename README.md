# NASA Turbofan RUL Intelligence Platform

### Aerospace-Grade Predictive Maintenance Platform for NASA C-MAPSS FD001 Turbofan Engine Remaining Useful Life (RUL) Estimation

**Author:** Vinayak Nayyar (1024030924)  
**Faculty Advisor:** Dr. Manisha Panjeta  
**Domain:** Aerospace Prognostics & Predictive Maintenance  
**Dataset:** NASA Ames Prognostics Center of Excellence (PCoE) — C-MAPSS FD001  

---

## 1. Executive Summary & Headline Research Metrics

- **100 Unseen NASA Test Engines:** Evaluated at final censored cycle under single sea-level operating regime with progressive High-Pressure Compressor (HPC) thermal-mechanical degradation.
- **9.80 cycles Test MAE (Proposed Weighted Ensemble):** State-of-the-art error reduction combining LightGBM-H (0.478), ExtraTrees-H (0.291), and XGBoost-H (0.217).
- **13.51 cycles Test RMSE** (Stacking: 13.50 cycles).
- **0.894 Test R² Score** (explaining 89.4% of total RUL variance).
- **83.0% within ±20 cycles** (Standard operational maintenance planning band).
- **64.0% within ±10 cycles** (Tight flight-critical overhaul precision).
- **NASA PHM Score: 268.3** (Asymmetric exponential loss punishing delayed uninspected maintenance).

---

## 2. Platform Architecture

The repository is structured into modular components:

```
ml project/
├── FINAL_PPT_ML.pptx          # Primary presentation reference (17 slides)
├── turbofan-rul-ml/           # Original ML research codebase, models & retraining
│   ├── data/raw/              # train_FD001.txt, test_FD001.txt, RUL_FD001.txt
│   ├── retraining/            # Results, figures, OOF & test predictions
│   └── src/                   # Preprocessing, feature engineering & models
├── backend/                   # FastAPI REST API
│   └── main.py                # Telemetry endpoints, inference & precision matrices
├── frontend/                  # React + TypeScript + Vite + Tailwind CSS dashboard
│   ├── src/
│   │   ├── components/        # TurbofanSchematic, Navbar, Sidebar
│   │   ├── views/             # 9 dedicated functional flight-deck pages
│   │   ├── data/              # Consolidated 100-engine telemetry & metrics
│   │   └── types/             # TypeScript definitions
│   └── public/assets/         # Authentic presentation cross-sections & charts
└── start_platform.bat         # Single-click launcher for backend + frontend
```

---

## 3. Dedicated Dashboard Sections

1. **Overview Dashboard:**
   - Prominent 9.80 MAE hero metric card + 5 executive KPIs.
   - Interactive Two-Spool Turbofan Cross-Section (FAN, LPC, HPC [Gold Fault Highlight], CC, HPT, LPT, NOZ).
   - Component telemetry inspection drawer & authentic presentation diagram toggle.
   - Actual vs Predicted RUL scatter with ±20 cycle tolerance band.
   - Fleet degradation distribution histogram.

2. **Engine Monitoring Page:**
   - Interactive selector for all 100 NASA test engines.
   - Time-machine historical cycle scrub slider.
   - 14 Retained sensor channels telemetry table with live readings.
   - Interactive sensor trajectory graphs across operational life.

3. **RUL Prediction Console:**
   - On-demand inference runner across 14 model architectures.
   - Support for external aircraft history CSV upload.
   - Warning indicators (Critical ≤25c, Advisory ≤50c, Nominal >50c).
   - Sensor history visualization and aerospace uncertainty disclaimer.

4. **Sensor Analytics Page:**
   - 21-Sensor Variance Analysis against the 1e-5 threshold (highlighting 7 dropped constant channels).
   - 14-Channel Cross-Sensor Correlation Heatmap (highlighting s9 & s14 0.96 collinearity).
   - 6 Prioritized Degradation Trajectories: s3 (HPC temp), s4 (LPT temp), s7 (P30), s11 (Ps30), s14 (core speed), s9 (Nc).

5. **Model Performance Page:**
   - Complete benchmark table of all 11 base models and 3 ensembles.
   - 5-Fold GroupKFold CV vs NASA Test Fleet metrics.
   - Horizontal model ranking bar chart (MAE, RMSE, R², ±20 band).
   - Model architecture & hyperparameter inspector.

6. **Model Comparison & Precision Matrix Outcomes:**
   - **Ensemble Explainability:** SLSQP out-of-fold weight optimization (0.478, 0.291, 0.217, 0.013).
   - **Paired Bootstrap CI:** [-0.59, +0.17 cycles] proving gain over LightGBM-H is within statistical noise.
   - **Statistical Error Precision Matrix:** Inverse residual error covariance ($P = \Sigma^{-1}$) showing Gauss-Markov BLUE weights and information concentration.
   - **Operational Decision Precision Matrix:** 2x2 Confusion Matrix and classification metrics (Precision, Recall, Specificity, Accuracy, F1, False Alarm Rate) at RUL ≤ 20c and RUL ≤ 30c.

7. **Methodology Pipeline:**
   - 8-stage interactive engineering flow: Collection → Validation → Selection → Feature Engineering → RUL Target Cap → GroupKFold → Model Training → NASA Test Evaluation.
   - 15 Baseline vs 43 History Feature Set (-H) deep-dive.
   - Piece-wise linear 125-cycle plateau target capping justification.

8. **Ablation & Loss Analysis:**
   - XGBoost & LightGBM 4-stage ablation analysis (18.81 → 13.79 → 17.02 → 10.04 MAE).
   - 5-Fold cross-validation fold stability (6.92 to 9.89 MAE).
   - Error by true-RUL range (RUL ≤ 50: 3.4 cycles MAE).
   - NASA PHM exponential asymmetric penalty formula & leaderboard.

9. **About Project:**
   - Author, faculty advisor, academic attribution, and full-stack software stack.

---

## 4. Quick Start Instructions

### Prerequisites
- Node.js (v18+)
- Python (3.10+) with `fastapi`, `uvicorn`, `numpy`, `scipy`

### Launch Dashboard (Windows)
Double click `start_platform.bat` or run:

```bash
# Terminal 1: Backend
python -m uvicorn backend.main:app --host 0.0.0.0 --port 8000

# Terminal 2: Frontend
cd frontend
npm run dev
```

Open your browser at:
- **Frontend Dashboard:** [http://localhost:5173](http://localhost:5173)
- **FastAPI Interactive Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)
