
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

// Check whether the FraudShield AI backend is available.
export async function checkApiHealth() {
  try {
    const response = await fetch(`${API_BASE_URL}/health`);

    if (!response.ok) {
      throw new Error(`API returned status ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Backend connection failed:", error);
    throw error;
  }
}

// Send transaction data to the Random Forest prediction API.
export async function predictTransaction(transaction) {
  const response = await fetch(`${API_BASE_URL}/predict`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ transaction }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : data.detail?.message || "Transaction prediction failed.";

    throw new Error(message);
  }

  return data;
}

// Generate a rule-based investigation report.
export async function investigateTransaction(transaction) {
  const response = await fetch(`${API_BASE_URL}/investigate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ transaction }),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : data.detail?.message || "Investigation failed.";

    throw new Error(message);
  }

  return data;
}

// Fetch saved model evaluation metrics from the backend.
export async function getModelEvaluation() {
  const response = await fetch(`${API_BASE_URL}/model-evaluation`);

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data.detail === "string"
        ? data.detail
        : "Failed to load model evaluation data.";

    throw new Error(message);
  }

  return data;
}
