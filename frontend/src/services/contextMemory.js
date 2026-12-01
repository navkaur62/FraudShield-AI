
const STORAGE_KEY = "fraudshield_context_memory";
const MAX_RECORDS = 50;

// Retrieve saved investigation records.
export function getContextMemory() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Unable to read context memory:", error);
    return [];
  }
}

// Save a completed investigation report.
export function saveContextMemory(report) {
  try {
    const records = getContextMemory();

    const record = {
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
      prediction: report.prediction,
      investigation: report.investigation,
      decisionAuthority: report.decision_authority,
      disclaimer: report.disclaimer,
    };

    const updatedRecords = [record, ...records].slice(0, MAX_RECORDS);

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(updatedRecords)
    );

    return record;
  } catch (error) {
    console.error("Unable to save context memory:", error);
    throw new Error("Could not save the investigation to Context Memory.");
  }
}

// Delete one saved investigation.
export function deleteContextMemory(id) {
  const records = getContextMemory();
  const updatedRecords = records.filter((record) => record.id !== id);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));

  return updatedRecords;
}

// Clear all saved investigation records.
export function clearContextMemory() {
  localStorage.removeItem(STORAGE_KEY);
}
