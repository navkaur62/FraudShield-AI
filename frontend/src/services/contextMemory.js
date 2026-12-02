
const STORAGE_KEY = "fraudshield_context_memory";
const MAX_RECORDS = 50;

const notifyMemoryChanged = () => {
  window.dispatchEvent(new Event("fraudshield-memory-updated"));
};

export const getContextMemory = () => {
  try {
    const storedRecords = localStorage.getItem(STORAGE_KEY);
    return storedRecords ? JSON.parse(storedRecords) : [];
  } catch (error) {
    console.error("Unable to read Context Memory:", error);
    return [];
  }
};

export const saveContextMemory = (report) => {
  const newRecord = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    prediction: report.prediction,
    investigation: report.investigation,
    decisionAuthority: report.decision_authority,
    disclaimer: report.disclaimer,
  };

  const existingRecords = getContextMemory();
  const updatedRecords = [newRecord, ...existingRecords].slice(
    0,
    MAX_RECORDS
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));
  notifyMemoryChanged();

  return newRecord;
};

export const deleteContextMemory = (id) => {
  const updatedRecords = getContextMemory().filter(
    (record) => record.id !== id
  );

  localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedRecords));
  notifyMemoryChanged();
};

export const clearContextMemory = () => {
  localStorage.removeItem(STORAGE_KEY);
  notifyMemoryChanged();
};
