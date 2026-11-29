
import { useState } from "react";
import { AlertTriangle, CheckCircle2, LoaderCircle, RotateCcw, ShieldCheck } from "lucide-react";
import { predictTransaction } from "./services/api";

const TRANSACTION_FEATURES = [
  "Time",
  "V1", "V2", "V3", "V4", "V5", "V6", "V7",
  "V8", "V9", "V10", "V11", "V12", "V13", "V14",
  "V15", "V16", "V17", "V18", "V19", "V20", "V21",
  "V22", "V23", "V24", "V25", "V26", "V27", "V28",
  "Amount",
];

const createEmptyTransaction = () =>
  Object.fromEntries(TRANSACTION_FEATURES.map((feature) => [feature, ""]));

export default function TransactionPrediction() {
  const [transaction, setTransaction] = useState(createEmptyTransaction);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setTransaction((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setResult(null);

    const missingFeatures = TRANSACTION_FEATURES.filter(
      (feature) => transaction[feature].trim() === ""
    );

    if (missingFeatures.length > 0) {
      setError(`Please enter all 30 features. Missing: ${missingFeatures.join(", ")}`);
      return;
    }

    const numericTransaction = {};

    for (const feature of TRANSACTION_FEATURES) {
      const value = Number(transaction[feature]);

      if (!Number.isFinite(value)) {
        setError(`${feature} must contain a valid number.`);
        return;
      }

      numericTransaction[feature] = value;
    }

    try {
      setLoading(true);
      const prediction = await predictTransaction(numericTransaction);
      setResult(prediction);
    } catch (err) {
      setError(err.message || "Unable to get a prediction. Please check the backend.");
    } finally {
      setLoading(false);
    }
  }

  function handleReset() {
    setTransaction(createEmptyTransaction());
    setResult(null);
    setError("");
  }

  return (
    <section className="prediction-page">
      <div className="prediction-heading">
        <div>
          <span className="prediction-eyebrow">FRAUD DETECTION</span>
          <h1>Transaction Prediction</h1>
          <p>
            Submit transaction features to the FraudShield AI machine learning model.
          </p>
        </div>
        <div className="prediction-heading-icon">
          <ShieldCheck size={28} />
        </div>
      </div>

      <div className="prediction-info">
        <AlertTriangle size={19} />
        <p>
          Enter all 30 numerical features. V1–V28 are anonymized PCA-transformed
          features; their individual meanings are not available. Use genuine
          dataset feature values or clearly labelled test data.
        </p>
      </div>

      <form className="prediction-form" onSubmit={handleSubmit}>
        <div className="prediction-form-header">
          <div>
            <h2>Transaction Details</h2>
            <p>All fields are required.</p>
          </div>
          <span>30 FEATURES</span>
        </div>

        <div className="prediction-fields">
          {TRANSACTION_FEATURES.map((feature) => (
            <label className="prediction-field" key={feature}>
              <span>{feature}</span>
              <input
                type="number"
                name={feature}
                value={transaction[feature]}
                onChange={handleChange}
                placeholder={`Enter ${feature}`}
                step="any"
                required
              />
            </label>
          ))}
        </div>

        <div className="prediction-actions">
          <button
            type="button"
            className="prediction-reset-button"
            onClick={handleReset}
            disabled={loading}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="submit"
            className="prediction-submit-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle className="prediction-spinner" size={17} />
                Analyzing...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Analyze Transaction
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="prediction-error">
          <AlertTriangle size={19} />
          <p>{error}</p>
        </div>
      )}

      {result && (
        <div className="prediction-result">
          <div className="prediction-result-heading">
            <div>
              <span className="prediction-eyebrow">MODEL RESULT</span>
              <h2>Prediction Summary</h2>
            </div>
            {result.prediction === 1 ? (
              <AlertTriangle size={27} />
            ) : (
              <CheckCircle2 size={27} />
            )}
          </div>

          <div className="prediction-result-grid">
            <div className="prediction-result-card">
              <span>Prediction</span>
              <strong>{result.label}</strong>
            </div>

            <div className="prediction-result-card">
              <span>Fraud Probability</span>
              <strong>
                {(result.fraud_probability * 100).toFixed(2)}%
              </strong>
            </div>

            <div className="prediction-result-card">
              <span>Decision Threshold</span>
              <strong>{(result.threshold * 100).toFixed(2)}%</strong>
            </div>

            <div className="prediction-result-card">
              <span>Model</span>
              <strong>{result.model}</strong>
            </div>
          </div>

          <p className="prediction-disclaimer">
            {result.disclaimer}
          </p>
        </div>
      )}
    </section>
  );
}
