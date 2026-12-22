
import { useEffect, useMemo, useState } from "react";
import {
  ShieldCheck, LayoutDashboard, FileSearch, BrainCircuit,
  Search, Bell, SlidersHorizontal, ArrowUpRight, Clock3,
  AlertTriangle, CheckCircle2, Activity, CreditCard,
  ChevronDown, CircleHelp, Menu, X, BarChart3
} from "lucide-react";
import TransactionPrediction from "./TransactionPrediction";
import {
  ResponsiveContainer, PieChart, Pie, Cell, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  AreaChart, Area, LineChart, Line, Legend
} from "recharts";
import ContextMemory from "./ContextMemory";
import { getContextMemory } from "./services/contextMemory";
import "./App.css";
import {
  checkApiHealth,
  getModelEvaluation,
} from "./services/api";
import Investigations from "./Investigations";
import ModelEvaluation from "./ModelEvaluation";
const COLORS = ["#f16b91", "#f3c96c", "#bd91ee", "#65dfd0", "#66758c"];

const fraudDistribution = [
  { name: "Fraud", value: 52, color: "#f16b91" },
  { name: "Suspicious", value: 15, color: "#f3c96c" },
  { name: "Inconclusive", value: 19, color: "#bd91ee" },
  { name: "Legitimate", value: 14, color: "#65dfd0" },
];

const activityData = [
  { day: "19", fraud: 4, suspicious: 1, legitimate: 2 },
  { day: "20", fraud: 2, suspicious: 2, legitimate: 1 },
  { day: "21", fraud: 8, suspicious: 2, legitimate: 1 },
  { day: "22", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "23", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "24", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "25", fraud: 20, suspicious: 2, legitimate: 7 },
  { day: "26", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "27", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "28", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "29", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "30", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "Dec 1", fraud: 3, suspicious: 2, legitimate: 4 },
  { day: "2", fraud: 5, suspicious: 3, legitimate: 5 },
  { day: "3", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "4", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "5", fraud: 1, suspicious: 0, legitimate: 1 },
  { day: "6", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "7", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "8", fraud: 5, suspicious: 3, legitimate: 4 },
  { day: "9", fraud: 2, suspicious: 1, legitimate: 2 },
  { day: "10", fraud: 1, suspicious: 0, legitimate: 1 },
  { day: "11", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "12", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "13", fraud: 4, suspicious: 0, legitimate: 0 },
  { day: "14", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "15", fraud: 6, suspicious: 5, legitimate: 2 },
  { day: "16", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "17", fraud: 0, suspicious: 0, legitimate: 0 },
  { day: "18", fraud: 1, suspicious: 0, legitimate: 1 },
];

const riskFactors = [
  { name: "Unusual transaction pattern", value: 88 },
  { name: "Amount deviation", value: 74 },
  { name: "Anomalous feature pattern", value: 65 },
  { name: "Transaction timing", value: 48 },
  { name: "Model risk score", value: 39 },
];

const initialInvestigations = [
  {
    id: "INV-298",
    status: "Fraud",
    source: "Transaction risk",
    title: "High-risk transaction flagged by model",
    time: "Recently detected",
    amount: "$2,450.00",
    score: "96.2%",
  },
  {
    id: "INV-297",
    status: "Suspicious",
    source: "Anomaly detection",
    title: "Unusual transaction amount pattern",
    time: "Recently detected",
    amount: "$1,890.00",
    score: "78.4%",
  },
  {
    id: "INV-296",
    status: "Fraud",
    source: "Model prediction",
    title: "Transaction requires manual review",
    time: "Recently detected",
    amount: "$3,120.00",
    score: "92.1%",
  },
  {
    id: "INV-295",
    status: "Legitimate",
    source: "Model prediction",
    title: "Transaction classified as legitimate",
    time: "Recently detected",
    amount: "$120.00",
    score: "3.8%",
  },
  {
    id: "INV-294",
    status: "Suspicious",
    source: "Risk analysis",
    title: "Transaction marked for further review",
    time: "Recently detected",
    amount: "$980.00",
    score: "69.5%",
  },
];

function Header({ activePage, setActivePage, search, setSearch }) {
  const [mobileOpen, setMobileOpen] = useState(false);

const navItems = [
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transaction Prediction", icon: CreditCard },
  { label: "Investigations", icon: FileSearch },
  { label: "Context Memory", icon: BrainCircuit },
  { label: "Model Evaluation", icon: BarChart3 },
];
  return (
    <header className="main-header">
      <div className="brand">
        <div className="brand-symbol"><ShieldCheck size={25} /></div>
        <span>FraudShield <b>AI</b></span>
      </div>

      <button
        className="mobile-menu"
        onClick={() => setMobileOpen(!mobileOpen)}
        aria-label="Toggle navigation"
      >
        {mobileOpen ? <X /> : <Menu />}
      </button>

      <nav className={`main-nav ${mobileOpen ? "nav-open" : ""}`}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              className={activePage === item.label ? "nav-link selected" : "nav-link"}
              onClick={() => {
                setActivePage(item.label);
                setMobileOpen(false);
              }}
            >
              <Icon size={16} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="header-actions">
        <label className="header-search">
          <Search size={16} />
          <input
            placeholder="Search investigations..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>

        <button className="ask-button" onClick={() => setActivePage("Investigations")}>
          <BrainCircuit size={16} />
          Ask a question
        </button>

        <button className="icon-button" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="user-avatar">FA</div>
      </div>
    </header>
  );
}

function Metric({ title, value, suffix, icon: Icon, detail, tone }) {
  return (
    <article className="metric-card">
      <div className="metric-heading">
        <span>{title}</span>
        <div className={`metric-icon ${tone}`}><Icon size={18} /></div>
      </div>
      <div className="metric-value">
        {value}
        {suffix && <small>{suffix}</small>}
      </div>
      <div className="metric-detail">{detail}</div>
    </article>
  );
}

function PanelHeading({ title, subtitle, action }) {
  return (
    <div className="panel-heading">
      <div>
        <h3>{title}</h3>
        {subtitle && <p>{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}


function DistributionPanel({ records }) {
  const fraudCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "fraudulent"
  ).length;

  const legitimateCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "legitimate"
  ).length;

  const otherCount = records.length - fraudCount - legitimateCount;

  const distributionData = [
    { name: "Fraudulent", value: fraudCount, color: "#f16b91" },
    { name: "Legitimate", value: legitimateCount, color: "#65dfd0" },
    { name: "Other", value: otherCount, color: "#66758c" },
  ].filter((item) => item.value > 0);

  const total = records.length;

  return (
    <section className="panel distribution-panel">
      <PanelHeading
        title="Investigation Distribution"
        subtitle="Actual saved investigation classifications"
        action={
          <span className="chart-period">
            Live records
          </span>
        }
      />

      <div className="distribution-content">
        <div className="donut-wrap">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={distributionData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={66}
                outerRadius={91}
                paddingAngle={4}
                stroke="none"
              >
                {distributionData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>

              <Tooltip
                contentStyle={{
                  background: "#111d2d",
                  border: "1px solid #34445a",
                  borderRadius: 9,
                  color: "#fff",
                }}
              />
            </PieChart>
          </ResponsiveContainer>

          <div className="donut-center">
            <strong>{total}</strong>
            <span>Reports</span>
          </div>
        </div>

        <div className="legend-list">
          {[
            { name: "Fraudulent", value: fraudCount, color: "#f16b91" },
            { name: "Legitimate", value: legitimateCount, color: "#65dfd0" },
            { name: "Other", value: otherCount, color: "#66758c" },
          ].map((item) => (
            <div className="legend-row" key={item.name}>
              <span className="legend-name">
                <i style={{ background: item.color }} />
                {item.name}
              </span>

              <strong>{item.value}</strong>

              <span className="legend-percent">
                {total > 0
                  ? `${((item.value / total) * 100).toFixed(1)}%`
                  : "0%"}
              </span>
            </div>
          ))}

          {total === 0 && (
            <p className="muted">
              No saved investigation reports yet.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}



function ActivityPanel({ records }) {
  // Create the last 7 calendar days.
  const activityData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const dayRecords = records.filter((record) => {
      const recordDate = new Date(record.createdAt);
      return (
        !Number.isNaN(recordDate.getTime()) &&
        recordDate.toDateString() === date.toDateString()
      );
    });

    return {
      day: date.toLocaleDateString("en-US", { weekday: "short" }),
      fraud: dayRecords.filter(
        (record) =>
          record.prediction?.label?.toLowerCase() === "fraudulent"
      ).length,
      legitimate: dayRecords.filter(
        (record) =>
          record.prediction?.label?.toLowerCase() === "legitimate"
      ).length,
      other: dayRecords.filter(
        (record) =>
          !["fraudulent", "legitimate"].includes(
            record.prediction?.label?.toLowerCase()
          )
      ).length,
    };
  });

  const hasActivity = activityData.some(
    (item) => item.fraud + item.legitimate + item.other > 0
  );

  return (
    <section className="panel activity-chart-panel">
      <PanelHeading
        title="Transaction Activity"
        subtitle="Actual saved investigation volume"
        action={<span className="chart-period">Last 7 days</span>}
      />

      <div className="chart-legend">
        <span><i className="dot fraud-dot" /> Fraudulent</span>
        <span><i className="dot legitimate-dot" /> Legitimate</span>
        <span><i className="dot suspicious-dot" /> Other</span>
      </div>

      <div className="large-chart">
        {hasActivity ? (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={activityData}
              margin={{ top: 12, right: 8, left: -18, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#26364a"
                strokeDasharray="3 5"
                vertical={false}
              />
              <XAxis
                dataKey="day"
                tick={{ fill: "#91a0b5", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "#91a0b5", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#111d2d",
                  border: "1px solid #34445a",
                  borderRadius: 9,
                }}
                labelStyle={{ color: "#fff" }}
              />
              <Bar
                dataKey="fraud"
                name="Fraudulent"
                stackId="a"
                fill="#f16b91"
              />
              <Bar
                dataKey="legitimate"
                name="Legitimate"
                stackId="a"
                fill="#65dfd0"
              />
              <Bar
                dataKey="other"
                name="Other"
                stackId="a"
                fill="#f3c96c"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="muted">
            No investigation activity recorded in the last 7 days.
          </p>
        )}
      </div>
    </section>
  );
}


function RiskPanel({ records }) {
  // Read actual fraud probabilities from saved reports.
  const probabilities = records
    .map((record) => Number(record.prediction?.fraud_probability))
    .filter(
      (probability) =>
        Number.isFinite(probability) &&
        probability >= 0 &&
        probability <= 1
    );

  const total = probabilities.length;

  const averageProbability =
    total > 0
      ? probabilities.reduce((sum, value) => sum + value, 0) / total
      : 0;

  const highestProbability =
    total > 0 ? Math.max(...probabilities) : 0;

  // These are descriptive score groups, not model decision thresholds.
  const highRiskCount = probabilities.filter(
    (value) => value >= 0.7
  ).length;

  const lowRiskCount = probabilities.filter(
    (value) => value < 0.3
  ).length;

  const riskFactors = [
    {
      name: "Average Fraud Probability",
      value: averageProbability * 100,
    },
    {
      name: "Highest Fraud Probability",
      value: highestProbability * 100,
    },
    {
      name: "High Probability Reports (70%+)",
      value: total > 0 ? (highRiskCount / total) * 100 : 0,
      count: highRiskCount,
    },
    {
      name: "Low Probability Reports (Below 30%)",
      value: total > 0 ? (lowRiskCount / total) * 100 : 0,
      count: lowRiskCount,
    },
  ];

  return (
    <section className="panel risk-panel">
      <PanelHeading
        title="Risk Overview"
        subtitle="Model-estimated fraud probabilities"
        action={
          <span className="small-link">
            {total} Reports
          </span>
        }
      />

      <div className="risk-list">
        {riskFactors.map((factor, index) => (
          <div className="risk-row" key={factor.name}>
            <div className="risk-label">
              <span>{factor.name}</span>
              <strong>
                {factor.count !== undefined
                  ? `${factor.count} (${factor.value.toFixed(1)}%)`
                  : `${factor.value.toFixed(1)}%`}
              </strong>
            </div>

            <div className="progress-track">
              <div
                className={`progress-fill progress-${index}`}
                style={{
                  width: `${Math.min(100, factor.value)}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="risk-note">
        <AlertTriangle size={15} />
        Scores are model-estimated probabilities, not SHAP explanations
        or confirmed fraud findings.
      </div>

      {total === 0 && (
        <p className="muted">
          No saved reports with valid fraud probabilities yet.
        </p>
      )}
    </section>
  );
}



function ResponsePanel({ records }) {
  const total = records.length;

  const fraudCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "fraudulent"
  ).length;

  const legitimateCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "legitimate"
  ).length;

  const probabilities = records
    .map((record) => Number(record.prediction?.fraud_probability))
    .filter(
      (value) =>
        Number.isFinite(value) && value >= 0 && value <= 1
    );

  const averageProbability =
    probabilities.length > 0
      ? probabilities.reduce((sum, value) => sum + value, 0) /
        probabilities.length
      : null;

  return (
    <section className="panel response-panel">
      <PanelHeading
        title="Investigation Summary"
        subtitle="Statistics from saved investigation records"
        action={<Activity size={18} className="muted" />}
      />

      <div className="response-highlight">
        <div>
          <span>Prediction engine</span>
          <strong>Random Forest</strong>
        </div>
        <span className="ready-pill"><i /> Model configured</span>
      </div>

      <div className="response-stats">
        <div>
          <span>Total Reports</span>
          <strong>{total}</strong>
        </div>
        <div>
          <span>Fraud Reports</span>
          <strong>{fraudCount}</strong>
        </div>
        <div>
          <span>Legitimate Reports</span>
          <strong>{legitimateCount}</strong>
        </div>
      </div>

      <div className="response-stats">
        <div>
          <span>Average Fraud Probability</span>
          <strong>
            {averageProbability === null
              ? "—"
              : `${(averageProbability * 100).toFixed(2)}%`}
          </strong>
        </div>
        <div>
          <span>Probability Records</span>
          <strong>{probabilities.length}</strong>
        </div>
      </div>

      {total === 0 && (
        <p className="muted">
          No saved investigation records available yet.
        </p>
      )}
    </section>
  );
}


function TrendPanel({ records }) {
  const trendData = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setHours(0, 0, 0, 0);
    date.setDate(date.getDate() - (6 - index));

    const dayRecords = records.filter((record) => {
      const createdAt = new Date(record.createdAt);

      return (
        !Number.isNaN(createdAt.getTime()) &&
        createdAt.toDateString() === date.toDateString()
      );
    });

    return {
      date: date.toLocaleDateString("en-IN", {
        weekday: "short",
      }),
      fraud: dayRecords.filter(
        (record) =>
          record.prediction?.label?.toLowerCase() === "fraudulent"
      ).length,
      legitimate: dayRecords.filter(
        (record) =>
          record.prediction?.label?.toLowerCase() === "legitimate"
      ).length,
    };
  });

  const hasRecords = trendData.some(
    (item) => item.fraud > 0 || item.legitimate > 0
  );

  return (
    <section className="panel trend-panel">
      <PanelHeading
        title="Fraud Trend Analysis"
        subtitle="Daily saved predictions over the last 7 days"
        action={<span className="chart-period">Last 7 days</span>}
      />

      <div className="chart-legend">
        <span><i className="dot fraud-dot" /> Fraud cases</span>
        <span><i className="dot legitimate-dot" /> Legitimate cases</span>
      </div>

      <div className="trend-chart">
        {hasRecords ? (
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={trendData}
              margin={{ top: 10, right: 10, left: -20, bottom: 0 }}
            >
              <CartesianGrid
                stroke="#26364a"
                strokeDasharray="3 5"
                vertical={false}
              />
              <XAxis
                dataKey="date"
                tick={{ fill: "#91a0b5", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fill: "#91a0b5", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                contentStyle={{
                  background: "#111d2d",
                  border: "1px solid #34445a",
                  borderRadius: 9,
                }}
              />
              <Line
                type="monotone"
                dataKey="fraud"
                name="Fraud"
                stroke="#f16b91"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
              <Line
                type="monotone"
                dataKey="legitimate"
                name="Legitimate"
                stroke="#65dfd0"
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            </LineChart>
          </ResponsiveContainer>
        ) : (
          <p className="muted">
            No saved predictions found in the last 7 days.
          </p>
        )}
      </div>
    </section>
  );
}


function InvestigationQueue({
  records,
  search,
  activeFilter,
  setActiveFilter,
}) {
  const filtered = useMemo(() => {
    return records.filter((record) => {
      const label = record.prediction?.label || "Other";

      const status =
        label.toLowerCase() === "fraudulent"
          ? "Fraud"
          : label.toLowerCase() === "legitimate"
            ? "Legitimate"
            : "Other";

      const matchesFilter =
        activeFilter === "All" || status === activeFilter;

      const id = record.id
        ? record.id.slice(0, 8).toUpperCase()
        : "UNKNOWN";

      const query = search.toLowerCase();

      const summary =
        typeof record.investigation === "string"
          ? record.investigation
          : JSON.stringify(record.investigation || "");

      const searchableText =
        `${id} ${label} ${status} ${summary}`.toLowerCase();

      return matchesFilter && searchableText.includes(query);
    });
  }, [records, search, activeFilter]);

  const getCount = (filter) => {
    return records.filter((record) => {
      const label = record.prediction?.label?.toLowerCase();

      if (filter === "All") return true;
      if (filter === "Fraud") return label === "fraudulent";
      if (filter === "Legitimate") return label === "legitimate";
      if (filter === "Other") {
        return !["fraudulent", "legitimate"].includes(label);
      }

      return false;
    }).length;
  };

  return (
    <section className="panel queue-panel">
      <PanelHeading
        title="Investigation Queue"
        subtitle="Recent saved investigation reports"
        action={
          <button
            className="small-link"
            onClick={() => setActiveFilter("All")}
          >
            View all <ArrowUpRight size={14} />
          </button>
        }
      />

      <div className="queue-tabs">
        {["All", "Fraud", "Legitimate", "Other"].map((filter) => (
          <button
            key={filter}
            className={
              activeFilter === filter
                ? "queue-tab active-tab"
                : "queue-tab"
            }
            onClick={() => setActiveFilter(filter)}
          >
            {filter}
            <span>{getCount(filter)}</span>
          </button>
        ))}
      </div>

      <div className="investigation-list">
        {filtered.map((record) => {
          const label = record.prediction?.label || "Other";

          const status =
            label.toLowerCase() === "fraudulent"
              ? "Fraud"
              : label.toLowerCase() === "legitimate"
                ? "Legitimate"
                : "Other";

          const id = record.id
            ? record.id.slice(0, 8).toUpperCase()
            : "UNKNOWN";

          const probability = Number(
            record.prediction?.fraud_probability
          );

          const validProbability =
            Number.isFinite(probability) &&
            probability >= 0 &&
            probability <= 1;

          const date = record.createdAt
            ? new Date(record.createdAt)
            : null;

          const formattedDate =
            date && !Number.isNaN(date.getTime())
              ? date.toLocaleString()
              : "Date unavailable";

          const investigationText =
            typeof record.investigation === "string"
              ? record.investigation
              : record.investigation?.summary ||
                record.investigation?.assessment ||
                "Investigation report saved";

          return (
            <article className="investigation-item" key={record.id}>
              <div className="investigation-top">
                <span
                  className={`status-badge ${status.toLowerCase()}`}
                >
                  {status}
                </span>

                <span className="source-tag">
                  Context Memory
                </span>

                <strong className="investigation-id">
                  {id}
                </strong>
              </div>

              <h4>Investigation {id}</h4>

              <p>{investigationText}</p>

              <div className="investigation-meta">
                <span>
                  <Clock3 size={13} /> {formattedDate}
                </span>

                <span className="score-label">
                  Score:{" "}
                  {validProbability
                    ? `${(probability * 100).toFixed(1)}%`
                    : "Unavailable"}
                </span>
              </div>
            </article>
          );
        })}

        {filtered.length === 0 && (
          <div className="no-results">
            <Search size={22} />
            <p>No matching investigations found.</p>
          </div>
        )}
      </div>
    </section>
  );
}

function Dashboard({ search, apiStatus, healthData }) {
  const [activeFilter, setActiveFilter] = useState("All");

  // Load saved investigation reports from Context Memory.
  const [records, setRecords] = useState(() => getContextMemory());

  // Refresh whenever an investigation is saved, deleted, or cleared.
  useEffect(() => {
    const refreshRecords = () => {
      setRecords(getContextMemory());
    };

    window.addEventListener("fraudshield-memory-updated", refreshRecords);

    return () => {
      window.removeEventListener(
        "fraudshield-memory-updated",
        refreshRecords
      );
    };
  }, []);

  const totalInvestigations = records.length;

  const fraudCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "fraudulent"
  ).length;

  const legitimateCount = records.filter(
    (record) =>
      record.prediction?.label?.toLowerCase() === "legitimate"
  ).length;

  return (
    <>
      <section className="page-intro">
        <div>
          <div className="eyebrow">FRAUD INTELLIGENCE CENTER</div>
          <h1>Fraud Detection Dashboard</h1>
          <p>Monitor transaction risk, analyze model activity and review investigations.</p>
          <div className="filter-line">
            <span>Viewing <b>Demo overview</b> <ChevronDown size={13} /></span>
            <i />
            <span>Classification <b>All</b> <ChevronDown size={13} /></span>
            <i />
            <span>Model <b>Random Forest</b></span>
          </div>
        </div>

        <div
          className={`intro-status ${
            apiStatus === "connected"
              ? "status-connected"
              : apiStatus === "error"
                ? "status-error"
                : "status-checking"
          }`}
          title={
            apiStatus === "connected"
              ? "FastAPI backend is healthy and the model is loaded."
              : apiStatus === "error"
                ? "The backend is unavailable or the model is not loaded."
                : "Checking the FastAPI backend connection."
          }
        >
          <span className="live-dot" />
          {apiStatus === "connected"
            ? "Backend connected"
            : apiStatus === "error"
              ? "Backend unavailable"
              : "Checking backend..."}
        </div>
      </section>

      <section className="metrics-grid">
<Metric
  title="Total Investigations"
  value={totalInvestigations}
  icon={FileSearch}
  tone="blue"
  detail="Saved investigation reports"
/>

<Metric
  title="Fraud Predictions"
  value={fraudCount}
  icon={AlertTriangle}
  tone="pink"
  detail="Classified as fraudulent"
/>

<Metric
  title="Legitimate Predictions"
  value={legitimateCount}
  icon={CheckCircle2}
  tone="green"
  detail="Classified as legitimate"
/>
        <Metric
          title="Model"
          value={
            apiStatus === "checking"
              ? "Checking"
              : apiStatus === "connected"
                ? "Ready"
                : "Offline"
          }
          icon={ShieldCheck}
          tone="green"
          detail={
            apiStatus === "connected"
              ? "Model loaded by the backend"
              : apiStatus === "checking"
                ? "Verifying model availability"
                : "Backend connection required"
          }
        />
        <Metric
          title="Input Features"
          value={healthData?.feature_count ?? "—"}
          icon={Activity}
          tone="purple"
          detail={
            healthData
              ? "Features expected by the API"
              : "Feature count unavailable"
          }
        />
      </section>

      <section className="dashboard-grid">
        <div className="dashboard-main-column">
          <div className="top-chart-grid">
            <DistributionPanel records={records} />
            <ActivityPanel records={records} />
          </div>

          <div className="middle-grid">
            <RiskPanel records={records} />
            <ResponsePanel records={records} />
          </div>

          <TrendPanel records={records} />
        </div>

        <InvestigationQueue
          records={records}
          search={search}
          activeFilter={activeFilter}
          setActiveFilter={setActiveFilter}
        />
      </section>

      <div className="data-disclaimer">
        <CircleHelp size={15} />
          Dashboard investigation statistics and charts use saved Context Memory
          records. Model health and availability are checked live through the backend.

      </div>
    </>
  );
}

function SecondaryPage({ page }) {
  const content = {
    Investigations: {
      title: "Investigations",
      description: "Review transaction predictions and investigation summaries.",
      icon: FileSearch,
      message: "The investigation workspace will be connected to the FastAPI /investigate endpoint in the next integration phase.",
    },
    "Context Memory": {
      title: "Investigation Context",
      description: "Review evidence and context used by the investigation assistant.",
      icon: BrainCircuit,
      message: "This area will display the rule-based investigation evidence, limitations and recommended actions returned by the backend.",
    },
  };

  const current = content[page] || content.Investigations;
  const Icon = current.icon;

  return (
    <section className="secondary-page panel">
      <div className="secondary-icon"><Icon size={30} /></div>
      <h1>{current.title}</h1>
      <p>{current.description}</p>
      <div className="coming-soon">
        <Activity size={18} />
        {current.message}
      </div>
    </section>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("Dashboard");
  const [search, setSearch] = useState("");
  const [apiStatus, setApiStatus] = useState("checking");
  const [healthData, setHealthData] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const refreshApiHealth = async () => {
      try {
        const data = await checkApiHealth();

        if (!isMounted) return;

        setHealthData(data);
        setApiStatus(
          data.status === "healthy" && data.model_loaded
            ? "connected"
            : "error"
        );
      } catch {
        if (!isMounted) return;

        setHealthData(null);
        setApiStatus("error");
      }
    };

    refreshApiHealth();

    // Refresh the backend health status every 15 seconds.
    const intervalId = setInterval(refreshApiHealth, 15000);

    return () => {
      isMounted = false;
      clearInterval(intervalId);
    };
  }, []);

  return (
    <div className="app-shell">
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        search={search}
        setSearch={setSearch}
      />


<main className="page-content">
  {activePage === "Dashboard" ? (
    <Dashboard
      search={search}
      apiStatus={apiStatus}
      healthData={healthData}
    />
  ) : activePage === "Transaction Prediction" ? (
    <TransactionPrediction />
  ) : activePage === "Investigations" ? (
    <Investigations />
  ) : activePage === "Context Memory" ? (
  <ContextMemory />
) : activePage === "Model Evaluation" ? (
  <ModelEvaluation />
) : (
    <SecondaryPage page={activePage} />
  )}
</main>



      <footer className="app-footer">
        <span><ShieldCheck size={15} /> FraudShield AI</span>
        <span>Intelligent Credit Card Fraud Detection</span>
        <span>Machine Learning Security Platform</span>
      </footer>
    </div>
  );
}
