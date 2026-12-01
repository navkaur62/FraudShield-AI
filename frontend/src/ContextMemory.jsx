
import { useEffect, useState } from "react";
import {
  BrainCircuit,
  Trash2,
  Clock,
  ShieldAlert,
  ShieldCheck,
  ClipboardList,
  RefreshCw,
  AlertTriangle,
} from "lucide-react";

import {
  getContextMemory,
  deleteContextMemory,
  clearContextMemory,
} from "./services/contextMemory";

function formatDate(date) {
  return new Date(date).toLocaleString();
}

function formatProbability(value) {
  const probability = Number(value);
  return Number.isFinite(probability)
    ? `${(probability * 100).toFixed(2)}%`
    : "N/A";
}

export default function ContextMemory() {
  const [records, setRecords] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);

  function loadRecords() {
    setRecords(getContextMemory());
  }

  useEffect(() => {
    loadRecords();
  }, []);

  function handleDelete(id) {
    const updatedRecords = deleteContextMemory(id);
    setRecords(updatedRecords);
  }

  function handleClearAll() {
    clearContextMemory();
    setRecords([]);
    setShowConfirm(false);
  }

  const totalInvestigations = records.length;

  const fraudCount = records.filter(
    (record) => record.prediction?.label === "Fraudulent"
  ).length;

  const legitimateCount = records.filter(
    (record) => record.prediction?.label === "Legitimate"
  ).length;

  return (
    <div className="context-memory-page">
      <div className="context-memory-header">
        <div>
          <div className="context-memory-eyebrow">
            <BrainCircuit size={16} />
            INTELLIGENCE CENTER
          </div>

          <h1>Context Memory</h1>

          <p>
            Review previously saved investigations, prediction outcomes,
            and investigation evidence.
          </p>
        </div>

        <button
          className="context-refresh-button"
          onClick={loadRecords}
          type="button"
        >
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>

      <div className="context-memory-notice">
        <BrainCircuit size={19} />
        <span>
          Investigation history is stored locally in this browser.
          Original transaction feature values are not saved here.
        </span>
      </div>

      <div className="context-stats-grid">
        <div className="context-stat-card">
          <div className="context-stat-icon">
            <ClipboardList size={21} />
          </div>
          <span>Total Investigations</span>
          <h2>{totalInvestigations}</h2>
        </div>

        <div className="context-stat-card">
          <div className="context-stat-icon fraud">
            <ShieldAlert size={21} />
          </div>
          <span>Fraudulent Predictions</span>
          <h2>{fraudCount}</h2>
        </div>

        <div className="context-stat-card">
          <div className="context-stat-icon legitimate">
            <ShieldCheck size={21} />
          </div>
          <span>Legitimate Predictions</span>
          <h2>{legitimateCount}</h2>
        </div>
      </div>

      <div className="context-history-header">
        <div>
          <h2>Investigation History</h2>
          <p>Previously generated investigation reports</p>
        </div>

        {records.length > 0 && (
          <button
            className="context-clear-button"
            onClick={() => setShowConfirm(true)}
            type="button"
          >
            <Trash2 size={16} />
            Clear History
          </button>
        )}
      </div>

      {showConfirm && (
        <div className="context-confirm-panel">
          <AlertTriangle size={20} />
          <div>
            <strong>Clear all investigation history?</strong>
            <p>This action cannot be undone.</p>

            <div className="context-confirm-actions">
              <button onClick={handleClearAll} type="button">
                Yes, clear all
              </button>

              <button
                onClick={() => setShowConfirm(false)}
                type="button"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {records.length === 0 ? (
        <div className="context-empty-state">
          <div className="context-empty-icon">
            <BrainCircuit size={36} />
          </div>

          <h3>No investigation history yet</h3>

          <p>
            Completed investigations will automatically appear here.
            Visit the Investigations page to generate your first report.
          </p>
        </div>
      ) : (
        <div className="context-record-list">
          {records.map((record) => {
            const isFraud =
              record.prediction?.label === "Fraudulent";

            return (
              <div className="context-record-card" key={record.id}>
                <div className="context-record-top">
                  <div className="context-record-title">
                    <div
                      className={`context-record-icon ${
                        isFraud ? "fraud" : "legitimate"
                      }`}
                    >
                      {isFraud ? (
                        <ShieldAlert size={20} />
                      ) : (
                        <ShieldCheck size={20} />
                      )}
                    </div>

                    <div>
                      <h3>Investigation Report</h3>
                      <span className="context-record-date">
                        <Clock size={13} />
                        {formatDate(record.createdAt)}
                      </span>
                    </div>
                  </div>

                  <button
                    className="context-delete-button"
                    onClick={() => handleDelete(record.id)}
                    title="Delete this investigation"
                    type="button"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <div className="context-record-metrics">
                  <div>
                    <span>Prediction</span>
                    <strong
                      className={isFraud ? "fraud-text" : "legitimate-text"}
                    >
                      {record.prediction?.label || "Unknown"}
                    </strong>
                  </div>

                  <div>
                    <span>Fraud Probability</span>
                    <strong>
                      {formatProbability(
                        record.prediction?.fraud_probability
                      )}
                    </strong>
                  </div>

                  <div>
                    <span>Decision Authority</span>
                    <strong>
                      {record.decisionAuthority || "Random Forest"}
                    </strong>
                  </div>
                </div>

                <div className="context-record-summary">
                  <span>Investigation Summary</span>
                  <p>
                    {record.investigation?.summary ||
                      "No summary available."}
                  </p>
                </div>

                {Array.isArray(
                  record.investigation?.recommended_actions
                ) &&
                  record.investigation.recommended_actions.length > 0 && (
                    <div className="context-record-actions">
                      <span>Recommended Actions</span>
                      <ul>
                        {record.investigation.recommended_actions.map(
                          (action, index) => (
                            <li key={index}>{action}</li>
                          )
                        )}
                      </ul>
                    </div>
                  )}
              </div>
            );
          })}
        </div>
      )}

      <div className="context-memory-footer">
        <AlertTriangle size={15} />
        <span>
          Historical reports are for educational review only.
          They do not prove fraud or replace the Random Forest prediction.
        </span>
      </div>
    </div>
  );
}
