import { useEffect, useState } from "react";

const INCOME_CATEGORIES = ["Salary", "Pocket Money", "Freelance", "Other"];
const EXPENSE_CATEGORIES = [
  "Food",
  "Travel",
  "Shopping",
  "Bills",
  "Study",
  "Other",
];

function getTodayDate() {
  return new Date().toISOString().split("T")[0];
}

function TransactionForm({ onSave, editingTransaction, onCancelEdit }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState(getTodayDate());
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  // Fill form fields when user clicks Edit on a row
  useEffect(() => {
    if (editingTransaction) {
      setTitle(editingTransaction.title);
      setAmount(String(editingTransaction.amount));
      setType(editingTransaction.type);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
      setNote(editingTransaction.note || "");
      setError("");
    }
  }, [editingTransaction]);

  const categories =
    type === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleTypeChange = (newType) => {
    setType(newType);
    // Reset category so it matches the selected type
    const nextCategories =
      newType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
    if (!nextCategories.includes(category)) {
      setCategory(nextCategories[0]);
    }
  };

  const resetForm = () => {
    setTitle("");
    setAmount("");
    setType("expense");
    setCategory("Food");
    setDate(getTodayDate());
    setNote("");
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Basic JavaScript form validation
    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }
    if (!amount || Number(amount) <= 0) {
      setError("Please enter a valid amount greater than 0.");
      return;
    }
    if (!date) {
      setError("Please select a date.");
      return;
    }

    setError("");

    const transactionData = {
      title: title.trim(),
      amount: Number(amount),
      type,
      category,
      date,
      note: note.trim(),
    };

    const success = await onSave(transactionData);
    if (success) {
      resetForm();
    }
  };

  const handleCancel = () => {
    resetForm();
    onCancelEdit();
  };

  return (
    <div className="card shadow-sm section-card">
      <div className="card-header bg-white border-bottom py-3">
        <h5 className="mb-0 fw-semibold">
          <i
            className={`bi ${
              editingTransaction ? "bi-pencil-square" : "bi-plus-circle"
            } me-2 text-primary`}
          ></i>
          {editingTransaction ? "Edit Transaction" : "Add Transaction"}
        </h5>
      </div>

      <div className="card-body">
        {error && (
          <div className="alert alert-danger py-2 small" role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          {/* Type Switch */}
          <div className="mb-3">
            <label className="form-label fw-semibold small">Type</label>
            <div className="d-flex gap-2">
              <button
                type="button"
                className={`btn flex-fill btn-sm ${
                  type === "income" ? "btn-success" : "btn-outline-success"
                }`}
                onClick={() => handleTypeChange("income")}
              >
                <i className="bi bi-arrow-down-left me-1"></i>
                Income
              </button>
              <button
                type="button"
                className={`btn flex-fill btn-sm ${
                  type === "expense" ? "btn-danger" : "btn-outline-danger"
                }`}
                onClick={() => handleTypeChange("expense")}
              >
                <i className="bi bi-arrow-up-right me-1"></i>
                Expense
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="mb-3">
            <label htmlFor="title" className="form-label fw-semibold small">
              Title *
            </label>
            <input
              id="title"
              type="text"
              className="form-control"
              placeholder="e.g. Internship Stipend, Lunch"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          {/* Amount */}
          <div className="mb-3">
            <label htmlFor="amount" className="form-label fw-semibold small">
              Amount (₹) *
            </label>
            <input
              id="amount"
              type="number"
              min="1"
              step="0.01"
              className="form-control"
              placeholder="e.g. 500"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
            />
          </div>

          {/* Category */}
          <div className="mb-3">
            <label htmlFor="category" className="form-label fw-semibold small">
              Category
            </label>
            <select
              id="category"
              className="form-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Date */}
          <div className="mb-3">
            <label htmlFor="date" className="form-label fw-semibold small">
              Date *
            </label>
            <input
              id="date"
              type="date"
              className="form-control"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* Note */}
          <div className="mb-3">
            <label htmlFor="note" className="form-label fw-semibold small">
              Note (optional)
            </label>
            <input
              id="note"
              type="text"
              className="form-control"
              placeholder="Short note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div className="d-grid gap-2">
            <button type="submit" className="btn btn-primary">
              {editingTransaction ? "Update Transaction" : "Add Transaction"}
            </button>
            {editingTransaction && (
              <button
                type="button"
                className="btn btn-outline-secondary btn-sm"
                onClick={handleCancel}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}

export default TransactionForm;
