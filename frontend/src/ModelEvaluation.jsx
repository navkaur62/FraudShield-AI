
import { useEffect, useState } from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  LineChart,
  Line,
} from "recharts";
import { Activity, Target, ShieldCheck, AlertTriangle, RefreshCw } from "lucide-react";
import { getModelEvaluation } from "./services/api";
import "./ModelEvaluation.css";

function MetricCard({ title, value, description, icon: Icon }) {
  return (
    <div className="evaluation-card">
      <div className="evaluation-card-top">
        <span>{title}</span>
        <Icon size={19} />
      </div>
      <h2>{value}</h2>
      <p>{description}</p>
    </div>
  );
}

function formatPercent(value) {
  return `${(Number(value) * 100).toFixed(2)}%`;
}

export default function ModelEvaluation() {
  const [evaluation, setEvaluation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadEvaluation() {
    try {
      setLoading(true);
      setError("");
      const data = await getModelEvaluation();
      setEvaluation(data);
    } catch (err) {
      setError(err.message || "Unable to load model evaluation.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadEvaluation();
  }, []);

  if (loading) {
    return (
      <div className="evaluation-message">
        Loading model evaluation data...
      </div>
    );
  }

  if (error) {
    return (
      <div className="evaluation-message evaluation-error">
        <p>{error}</p>
        <button onClick={loadEvaluation}>
          <RefreshCw size={15} /> Retry
        </button>
      </div>
    );
  }

  if (!evaluation || !evaluation.model_metrics?.length) {
    return (
      <div className="evaluation-message">
        No model evaluation data is available.
      </div>
    );
  }

  const randomForest = evaluation.model_metrics.find(
    (item) => item.model === "Random Forest"
  );

  const thresholdRows = evaluation.threshold_comparison || [];

  const metricChartData = evaluation.model_metrics.map((item) => ({
    model: item.model,
    Precision: Number(item.precision),
    Recall: Number(item.recall),
    F1: Number(item.f1_score),
    "Average Precision": Number(item.average_precision),
  }));

  const thresholdChartData = thresholdRows.map((item) => ({
    threshold: Number(item.threshold).toFixed(1),
    Precision: Number(item.precision),
    Recall: Number(item.recall),
    F1: Number(item.f1),
  }));

  return (
    <div className="model-evaluation">
      <div className="page-intro">
        <div>
          <span className="eyebrow">MODEL PERFORMANCE</span>
          <h1>Model Evaluation</h1>
          <p className="evaluation-subtitle">
            Performance metrics and decision threshold analysis
          </p>
        </div>
        <button className="evaluation-refresh" onClick={loadEvaluation}>
          <RefreshCw size={15} /> Refresh Data
        </button>
      </div>

      <div className="evaluation-info">
        <div>
          <span>Active Model</span>
          <strong>{evaluation.model_name}</strong>
        </div>
        <div>
          <span>Production Threshold</span>
          <strong>{Number(evaluation.production_threshold).toFixed(2)}</strong>
        </div>
        <div>
          <span>Evaluation Source</span>
          <strong>Test Dataset</strong>
        </div>
      </div>

      {randomForest && (
        <div className="evaluation-metrics-grid">
          <MetricCard
            title="Precision"
            value={formatPercent(randomForest.precision)}
            description="Fraud predictions that were correct"
            icon={Target}
          />
          <MetricCard
            title="Recall"
            value={formatPercent(randomForest.recall)}
            description="Actual fraud cases detected"
            icon={ShieldCheck}
          />
          <MetricCard
            title="F1 Score"
            value={formatPercent(randomForest.f1_score)}
            description="Balance between precision and recall"
            icon={Activity}
          />
          <MetricCard
            title="Average Precision"
            value={formatPercent(randomForest.average_precision)}
            description="Precision-recall performance"
            icon={AlertTriangle}
          />
        </div>
      )}

      <section className="evaluation-panel">
        <div className="evaluation-section-heading">
          <div>
            <h2>Model Performance Comparison</h2>
            <p>Comparison of models on the test dataset</p>
          </div>
        </div>
        <div className="evaluation-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={metricChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#26384d" />
              <XAxis dataKey="model" stroke="#9aabc0" />
              <YAxis domain={[0, 1]} stroke="#9aabc0" />
              <Tooltip
                formatter={(value) => formatPercent(value)}
                contentStyle={{
                  background: "#101e30",
                  border: "1px solid #30445c",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Bar dataKey="Precision" fill="#61c5e5" />
              <Bar dataKey="Recall" fill="#a78bfa" />
              <Bar dataKey="F1" fill="#4fd1a5" />
              <Bar dataKey="Average Precision" fill="#f2b66d" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="evaluation-panel">
        <div className="evaluation-section-heading">
          <div>
            <h2>Threshold Comparison</h2>
            <p>
              How different classification thresholds affect model performance
            </p>
          </div>
          <span className="production-label">
            Production: {Number(evaluation.production_threshold).toFixed(1)}
          </span>
        </div>

        <div className="evaluation-chart">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={thresholdChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#26384d" />
              <XAxis dataKey="threshold" stroke="#9aabc0" />
              <YAxis domain={[0, 1]} stroke="#9aabc0" />
              <Tooltip
                formatter={(value) => formatPercent(value)}
                contentStyle={{
                  background: "#101e30",
                  border: "1px solid #30445c",
                  borderRadius: "8px",
                  color: "#fff",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="Precision"
                stroke="#61c5e5"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="Recall"
                stroke="#a78bfa"
                strokeWidth={2}
              />
              <Line
                type="monotone"
                dataKey="F1"
                stroke="#4fd1a5"
                strokeWidth={2}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="evaluation-table-wrapper">
          <table className="evaluation-table">
            <thead>
              <tr>
                <th>Threshold</th>
                <th>Precision</th>
                <th>Recall</th>
                <th>F1 Score</th>
                <th>Detected Fraud</th>
                <th>Missed Fraud</th>
                <th>False Alarms</th>
              </tr>
            </thead>
            <tbody>
              {thresholdRows.map((item) => {
                const isProduction =
                  Number(item.threshold) ===
                  Number(evaluation.production_threshold);

                return (
                  <tr
                    key={item.threshold}
                    className={isProduction ? "production-row" : ""}
                  >
                    <td>
                      {Number(item.threshold).toFixed(1)}
                      {isProduction && (
                        <span className="production-tag">Production</span>
                      )}
                    </td>
                    <td>{formatPercent(item.precision)}</td>
                    <td>{formatPercent(item.recall)}</td>
                    <td>{formatPercent(item.f1_score)}</td>
                    <td>{item.true_fraud_detected}</td>
                    <td>{item.missed_fraud}</td>
                    <td>{item.false_alarms}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <p className="evaluation-disclaimer">
        These metrics represent evaluation on the test dataset. They do not
        guarantee future performance. The production threshold remains
        unchanged.
      </p>
    </div>
  );
}
