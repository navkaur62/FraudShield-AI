import { saveContextMemory } from "./services/contextMemory";
import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardList,
  LoaderCircle,
  RotateCcw,
  ShieldCheck,
} from "lucide-react";
import { investigateTransaction } from "./services/api";

const FEATURES = [
  "Time",
  "V1", "V2", "V3", "V4", "V5", "V6", "V7",
  "V8", "V9", "V10", "V11", "V12", "V13", "V14",
  "V15", "V16", "V17", "V18", "V19", "V20", "V21",
  "V22", "V23", "V24", "V25", "V26", "V27", "V28",
  "Amount",
];

const createEmptyTransaction = () =>
  Object.fromEntries(FEATURES.map((feature) => [feature, ""]));

export default function Investigations() {
  const [transaction, setTransaction] = useState(createEmptyTransaction);
  const [report, setReport] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setTransaction((previous) => ({
      ...previous,
      [name]: value,
    }));
  }

  async function handleInvestigate(event) {
    event.preventDefault();
    setError("");
    setReport(null);

    const missing = FEATURES.filter(
      (feature) => transaction[feature].trim() === ""
    );

    if (missing.length > 0) {
      setError(`Please enter all 30 features. Missing: ${missing.join(", ")}`);
      return;
    }

    const numericTransaction = {};

    for (const feature of FEATURES) {
      const value = Number(transaction[feature]);

      if (!Number.isFinite(value)) {
        setError(`${feature} must contain a valid number.`);
        return;
      }

      numericTransaction[feature] = value;
    }

    const response = await investigateTransaction(numericTransaction);
    setReport(response);

    // Save the completed investigation in browser memory.
    try {
      saveContextMemory(response);
    } catch (memoryError) {
      console.error("Context Memory save failed:", memoryError);
    }
  }

  function handleReset() {
    setTransaction(createEmptyTransaction());
    setReport(null);
    setError("");
  }

  return (
    <section className="investigation-page">
      <div className="investigation-heading">
        <div>
          <span className="investigation-eyebrow">FRAUD ANALYSIS</span>
          <h1>Transaction Investigation</h1>
          <p>
            Analyze transaction features and generate an investigation report.
          </p>
        </div>

        <div className="investigation-heading-icon">
          <ClipboardList size={28} />
        </div>
      </div>

      <div className="investigation-notice">
        <AlertTriangle size={19} />
        <p>
          Enter all 30 numerical features. V1–V28 are anonymized PCA features.
          The investigation provides a rule-based explanation of the Random
          Forest prediction; it does not prove fraud.
        </p>
      </div>

      <form className="investigation-form" onSubmit={handleInvestigate}>
        <div className="investigation-form-header">
          <div>
            <h2>Transaction Information</h2>
            <p>All 30 numerical fields are required.</p>
          </div>
          <span>30 FEATURES</span>
        </div>

        <div className="investigation-fields">
          {FEATURES.map((feature) => (
            <label className="investigation-field" key={feature}>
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

        <div className="investigation-actions">
          <button
            type="button"
            className="investigation-reset-button"
            onClick={handleReset}
            disabled={loading}
          >
            <RotateCcw size={16} />
            Reset
          </button>

          <button
            type="submit"
            className="investigation-submit-button"
            disabled={loading}
          >
            {loading ? (
              <>
                <LoaderCircle className="investigation-spinner" size={17} />
                Investigating...
              </>
            ) : (
              <>
                <ShieldCheck size={17} />
                Generate Investigation
              </>
            )}
          </button>
        </div>
      </form>

      {error && (
        <div className="investigation-error">
          <AlertTriangle size={19} />
          <p>{error}</p>
        </div>
      )}

      {report && (
        <section className="investigation-report">
          <div className="investigation-report-heading">
            <div>
              <span className="investigation-eyebrow">ANALYSIS COMPLETE</span>
              <h2>Investigation Report</h2>
            </div>
            <CheckCircle2 size={27} />
          </div>

          <div className="investigation-prediction">
            <div>
              <span>Random Forest Prediction</span>
              <strong>{report.prediction.label}</strong>
            </div>
            <div>
              <span>Fraud Probability</span>
              <strong>
                {(report.prediction.fraud_probability * 100).toFixed(2)}%
              </strong>
            </div>
            <div>
              <span>Decision Threshold</span>
              <strong>
                {(report.prediction.threshold * 100).toFixed(2)}%
              </strong>
            </div>
          </div>

          <div className="investigation-report-section">
            <h3>Investigation Summary</h3>
            <p>{report.investigation.summary}</p>
          </div>

          <div className="investigation-report-section">
            <h3>Evidence Interpretation</h3>
            <p>{report.investigation.evidence_interpretation}</p>
          </div>

          <div className="investigation-report-section">
            <h3>Recommended Actions</h3>
            <ul>
              {report.investigation.recommended_actions.map((action, index) => (
                <li key={index}>{action}</li>
              ))}
            </ul>
          </div>

          <div className="investigation-report-section">
            <h3>Limitations</h3>
            <ul>
              {report.investigation.limitations.map((limitation, index) => (
                <li key={index}>{limitation}</li>
              ))}
            </ul>
          </div>

          <div className="investigation-report-section">
            <h3>Confidence Note</h3>
            <p>{report.investigation.confidence_note}</p>
          </div>

          <div className="investigation-authority">
            <ShieldCheck size={18} />
            <span>
              Decision authority: {report.decision_authority}
            </span>
          </div>

          <p className="investigation-disclaimer">
            {report.disclaimer}
          </p>
        </section>
      )}
    </section>
  );
}
