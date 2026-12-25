<div align="center">

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f2027,50:203a43,100:2c5364&height=220&section=header&text=FraudShield%20AI&fontSize=60&fontColor=ffffff&animation=fadeIn&fontAlignY=38&desc=Credit%20Card%20Fraud%20Detection%20and%20Investigation%20Platform&descAlignY=60&descSize=18" width="100%" alt="FraudShield AI banner"/>

<img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&pause=1000&color=00C2FF&center=true&vCenter=true&width=600&lines=Detect+risk.;Explain+evidence.;Support+informed+review." alt="Detect risk. Explain evidence. Support informed review."/>

<br/>

![Python](https://img.shields.io/badge/Python-3.12-3776AB?style=for-the-badge&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?style=for-the-badge&logo=scikitlearn&logoColor=white)

![Status](https://img.shields.io/badge/Status-Deployed-success?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-18%20passed-brightgreen?style=flat-square)
![Precision](https://img.shields.io/badge/Precision-92.77%25-blue?style=flat-square)
![Recall](https://img.shields.io/badge/Recall-78.57%25-orange?style=flat-square)

<br/>

[![Live App](https://img.shields.io/badge/🚀_Live_App-Launch-00C853?style=for-the-badge)](https://fraud-shield-ai-xi-sable.vercel.app/)
[![API Docs](https://img.shields.io/badge/📘_Swagger_UI-Explore-85EA2D?style=for-the-badge)](https://fraudshield-ai-api-4hcm.onrender.com/docs)
[![Health](https://img.shields.io/badge/💚_API_Health-Check-FF4081?style=for-the-badge)](https://fraudshield-ai-api-4hcm.onrender.com/health)

**[Overview](#-overview)** • **[Features](#-key-features)** • **[Architecture](#-system-architecture)** • **[Model](#-model-performance)** • **[API](#-api-reference)** • **[Setup](#-getting-started)** • **[Author](#-author)**

</div>

---

## 🔍 Overview

**FraudShield AI** is a full-stack machine learning application that identifies potentially fraudulent credit card transactions with a trained **Random Forest classifier**. It combines a React dashboard, a FastAPI backend and a rule-based investigation engine to deliver predictions, fraud risk scores and structured investigation insights.

> [!IMPORTANT]
> **The Random Forest model is the sole prediction authority.** The investigation engine explains the prediction and recommends review actions. It never changes the model's decision.

### 🌐 Live Links

| Component | Link |
|---|---|
| 🖥️ Web Application | [Launch FraudShield AI](https://fraud-shield-ai-xi-sable.vercel.app/) |
| ⚙️ Backend API | [Open API](https://fraudshield-ai-api-4hcm.onrender.com/) |
| 📘 API Documentation | [Explore Swagger UI](https://fraudshield-ai-api-4hcm.onrender.com/docs) |
| 📊 Model Evaluation | [View Metrics](https://fraudshield-ai-api-4hcm.onrender.com/model-evaluation) |
| 💚 Health Check | [Check API Health](https://fraudshield-ai-api-4hcm.onrender.com/health) |

---

## ✨ Key Features

| | Feature | Description |
|:---:|---|---|
| 🤖 | **ML Fraud Detection** | Random Forest classification of credit card transactions |
| 🎯 | **Risk Scoring** | Fraud probability score with a configurable decision threshold |
| 📊 | **Interactive Dashboard** | Transaction statistics, activity and risk information from saved records |
| 💳 | **Transaction Prediction** | Submit transaction features and receive predictions |
| 🕵️ | **Rule-Based Investigation** | Explanations, limitations and review actions, with no paid generative AI needed |
| 🗂️ | **Investigation Management** | Review and maintain investigation records |
| 🧠 | **Context Memory** | Saved predictions feed the dashboard and investigation views |
| 📈 | **Model Evaluation** | Performance metrics and threshold comparisons |
| 🛡️ | **Input Validation** | Rejects missing, unexpected and invalid values |
| 🧪 | **Automated Testing** | Backend tests for API, validation and investigation behaviour |

---

## 🧰 Technology Stack

| Layer | Technologies |
|---|---|
| 🎨 **Frontend** | React, Vite, JavaScript, CSS |
| ⚙️ **Backend** | Python, FastAPI, Uvicorn |
| 🤖 **Machine Learning** | Scikit-learn (Random Forest) |
| 🔢 **Data Processing** | Pandas, NumPy |
| 💾 **Model Persistence** | Joblib |
| ✅ **Validation** | Pydantic |
| 🗃️ **Record Storage** | Frontend context-memory workflow (no MongoDB) |
| 🧪 **Testing** | Pytest |
| ☁️ **Deployment** | Vercel, Render |
| 🔐 **Configuration** | Environment variables, python-dotenv |

---

## 🏗️ System Architecture

```mermaid
flowchart TD
    U([👤 User]) --> F[⚛️ React Frontend]
    F -->|REST API| B[⚡ FastAPI Backend]
    B --> V{🛡️ Pydantic Validation}
    V --> M[🌲 Random Forest Model]
    M --> R[🎯 Prediction and Risk Score]
    R --> P[/predict/]
    R --> I[/investigate/]
    I --> E[🕵️ Rule-Based Engine]
    E --> X[📝 Explanation and Recommendations]
    B --> EV[/model-evaluation/]
    EV --> PM[📈 Performance Metrics]

    classDef ui fill:#1e88e5,stroke:#0d47a1,color:#fff
    classDef api fill:#00897b,stroke:#004d40,color:#fff
    classDef ml fill:#f4511e,stroke:#bf360c,color:#fff
    classDef out fill:#8e24aa,stroke:#4a148c,color:#fff

    class U,F ui
    class B,V,P,I,EV api
    class M,R ml
    class E,X,PM out
```

**Design principles**

1. The frontend talks to the backend only through REST endpoints.
2. FastAPI validates every transaction before inference.
3. The Random Forest produces the authoritative prediction.
4. Investigation explanations add context and never override the model.
5. Evaluation metrics are exposed through a separate endpoint.

---

## 📊 Model Performance

### Configuration

| Property | Value |
|---|---|
| Algorithm | Random Forest Classifier |
| Input Features | 30 (`Time`, `V1`–`V28`, `Amount`) |
| Training / Testing Samples | 227,845 / 56,962 |
| Training / Testing Fraud Samples | 394 / 98 |
| Decision Threshold | 0.50 |

### Results on the Stratified Test Set

| Metric | Score | Visual |
|---|:---:|---|
| 🎯 Precision | **92.77%** | 🟩🟩🟩🟩🟩🟩🟩🟩🟩⬜ |
| 🔎 Recall | **78.57%** | 🟧🟧🟧🟧🟧🟧🟧🟧⬜⬜ |
| ⚖️ F1 Score | **85.08%** | 🟦🟦🟦🟦🟦🟦🟦🟦🟦⬜ |
| 📈 Average Precision | **86.69%** | 🟪🟪🟪🟪🟪🟪🟪🟪🟪⬜ |

<details>
<summary><b>🧮 Confusion matrix (derived from the metrics above)</b></summary>
<br/>

| | Predicted Legitimate | Predicted Fraud |
|---|:---:|:---:|
| **Actual Legitimate** | ✅ 56,858 | ⚠️ 6 |
| **Actual Fraud** | ❌ 21 | ✅ 77 |

The model caught 77 of 98 fraudulent transactions and raised 6 false alarms.

</details>

> [!NOTE]
> These results apply to the evaluated test dataset and do not guarantee real-world performance. The project also includes threshold comparison reports showing how the threshold affects detection and false alarms.

---

## 🔌 API Reference

| Method | Endpoint | Purpose |
|:---:|---|---|
| 🟢 `GET` | `/` | Basic API information |
| 🟢 `GET` | `/health` | API and model availability |
| 🟡 `POST` | `/predict` | Classify a transaction |
| 🟡 `POST` | `/investigate` | Generate a structured investigation |
| 🟢 `GET` | `/model-evaluation` | Performance and threshold metrics |

<details>
<summary><b>📥 Example request body</b></summary>
<br/>

Both `/predict` and `/investigate` require all 30 features.

```json
{
  "transaction": {
    "Time": 0.0,
    "V1": 0.0, "V2": 0.0, "V3": 0.0, "V4": 0.0,
    "V5": 0.0, "V6": 0.0, "V7": 0.0, "V8": 0.0,
    "V9": 0.0, "V10": 0.0, "V11": 0.0, "V12": 0.0,
    "V13": 0.0, "V14": 0.0, "V15": 0.0, "V16": 0.0,
    "V17": 0.0, "V18": 0.0, "V19": 0.0, "V20": 0.0,
    "V21": 0.0, "V22": 0.0, "V23": 0.0, "V24": 0.0,
    "V25": 0.0, "V26": 0.0, "V27": 0.0, "V28": 0.0,
    "Amount": 0.0
  }
}
```

This is a structural example, not a real transaction.

</details>

| 🔮 Prediction output | 🕵️ Investigation output |
|---|---|
| Predicted class and label | Investigation summary |
| Fraud probability score | Existing model prediction |
| Decision threshold | Risk interpretation |
| Model identification | Relevant limitations |
| Responsible-use disclaimer | Recommended review actions |

The engine does not assign invented meanings to the anonymized features `V1`–`V28`. Full schemas are in the [Swagger UI](https://fraudshield-ai-api-4hcm.onrender.com/docs).

---

## 🚀 Getting Started

**Prerequisites:** Python 3.12, Node.js with npm, and Git.

### 1️⃣ Clone the repository

```bash
git clone https://github.com/navkaur62/FraudShield-AI.git
cd FraudShield-AI
```

### 2️⃣ Set up the backend

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1      # macOS/Linux: source .venv/bin/activate
python -m pip install -r requirements.txt
```

> [!WARNING]
> The trained model must exist at `models/fraud_detection_model.joblib` before you start the API. The training dataset is not needed for predictions.

### 3️⃣ Run the backend

```powershell
python -m uvicorn src.api:app --reload
```

Runs at `http://127.0.0.1:8000`

### 4️⃣ Run the frontend

In a second terminal:

```powershell
cd frontend
npm install
```

Create `frontend/.env`:

```env
VITE_API_BASE_URL=http://127.0.0.1:8000
```

```powershell
npm run dev
```

Open the URL Vite prints, usually `http://localhost:5173`.

---

## 🧪 Testing

```powershell
python -m pytest -v
```

✅ **Latest verified result: 18 tests passed**, covering:

- Home and health endpoints
- Successful predictions
- Missing, unexpected and invalid inputs
- Investigation behaviour and error handling
- Preservation of the Random Forest prediction
- Rule-based recommendations and limitations

Verify the frontend production build:

```powershell
cd frontend
npm run build
```

---

## ☁️ Deployment

<details>
<summary><b>▲ Frontend on Vercel</b></summary>
<br/>

| Setting | Value |
|---|---|
| Framework | Vite |
| Root Directory | `frontend` |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Environment Variable | `VITE_API_BASE_URL` |

</details>

<details>
<summary><b>🟣 Backend on Render</b></summary>
<br/>

- Python FastAPI application served by Uvicorn
- Production dependencies in `requirements-prod.txt`
- CORS origins configured through `FRONTEND_ORIGINS`

</details>

---

## ⚖️ Responsible Use and Limitations

> [!CAUTION]
> FraudShield AI is an **educational and portfolio project**. It should not be used as a standalone financial decision-making system.

- A fraud prediction is not proof of criminal activity.
- A legitimate prediction does not guarantee that a transaction is safe.
- Probability scores are not necessarily calibrated real-world probabilities.
- Performance depends on the training data and decision threshold.
- Anonymized features should not be given unsupported interpretations.
- Rule-based results are explanations, not independent proof of fraud.

Real financial use would need authentication, rate limiting, monitoring and independent validation.

---

## 🗺️ Roadmap

- [ ] Model explainability with feature attribution
- [ ] Additional algorithms and comparative evaluation
- [ ] Probability calibration and threshold optimization
- [ ] Advanced transaction monitoring and alerting
- [ ] Stronger API authentication and abuse protection
- [ ] Better logging and operational monitoring
- [ ] More frontend and integration tests

---

## 👩‍💻 Author

<div align="center">

### Navdeep Kaur

**B.Tech, Computer Science and Engineering**<br/>
Specialization: IoT, Cyber Security and Blockchain

⭐ **If you find this project useful, consider giving it a star!** ⭐

*Detect risk. Explain evidence. Support informed review.*

<img src="https://capsule-render.vercel.app/api?type=waving&color=0:2c5364,50:203a43,100:0f2027&height=120&section=footer" width="100%" alt=""/>

</div>
