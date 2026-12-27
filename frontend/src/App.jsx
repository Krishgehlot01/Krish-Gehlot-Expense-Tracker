import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import TransactionForm from "./components/TransactionForm";
import TransactionList from "./components/TransactionList";
import "./App.css";

// Uses VITE_API_URL in production (Vercel), falls back to Vite proxy locally
const BASE_URL = (import.meta.env.VITE_API_URL || "").replace(/\/$/, "");
const API_URL = `${BASE_URL}/api/transactions`;

function App() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState(null); // { type: "success" | "danger", text: "" }
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Filter states
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");

  // Show temporary alert banner
  const showMessage = (type, text) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  // Fetch transactions from Express backend (with optional filters)
  const fetchTransactions = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (fromDate) params.append("fromDate", fromDate);
      if (toDate) params.append("toDate", toDate);
      if (typeFilter !== "all") params.append("type", typeFilter);

      const queryString = params.toString();
      const url = queryString ? `${API_URL}?${queryString}` : API_URL;

      const response = await fetch(url);
      if (!response.ok) {
        throw new Error("Failed to fetch transactions");
      }

      const data = await response.json();
      setTransactions(data);
    } catch (error) {
      showMessage(
        "danger",
        "Could not connect to backend server. Make sure backend is running on port 5000."
      );
    } finally {
      setLoading(false);
    }
  };

  // Refetch whenever filters change
  useEffect(() => {
    fetchTransactions();
  }, [fromDate, toDate, typeFilter]);

  // Add new transaction OR update existing one
  const handleSaveTransaction = async (formData) => {
    try {
      if (editingTransaction) {
        const response = await fetch(`${API_URL}/${editingTransaction._id}`, {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error("Update failed");
        }
        setEditingTransaction(null);
        showMessage("success", "Transaction updated successfully!");
      } else {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) {
          throw new Error("Add failed");
        }
        showMessage("success", "Transaction added successfully!");
      }
      fetchTransactions();
      return true;
    } catch (error) {
      showMessage("danger", "Failed to save transaction. Please try again.");
      return false;
    }
  };

  // Delete transaction
  const handleDeleteTransaction = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this transaction?"
    );
    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Delete failed");
      }
      if (editingTransaction && editingTransaction._id === id) {
        setEditingTransaction(null);
      }
      showMessage("success", "Transaction deleted successfully!");
      fetchTransactions();
    } catch (error) {
      showMessage("danger", "Failed to delete transaction.");
    }
  };

  // Clear all filters
  const handleClearFilters = () => {
    setFromDate("");
    setToDate("");
    setTypeFilter("all");
  };

  // Calculate total income, total expense, and remaining balance
  const totalIncome = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const totalExpense = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + Number(item.amount), 0);

  const balance = totalIncome - totalExpense;

  return (
    <>
      <Navbar />

      <main className="container my-4">
        {/* Status message */}
        {message && (
          <div
            className={`alert alert-${message.type} alert-dismissible fade show`}
            role="alert"
          >
            {message.text}
            <button
              type="button"
              className="btn-close"
              onClick={() => setMessage(null)}
            ></button>
          </div>
        )}

        {/* Summary Cards */}
        <SummaryCards
          totalIncome={totalIncome}
          totalExpense={totalExpense}
          balance={balance}
        />

        {/* Form + Table Layout */}
        <div className="row g-4">
          <div className="col-lg-4">
            <TransactionForm
              onSave={handleSaveTransaction}
              editingTransaction={editingTransaction}
              onCancelEdit={() => setEditingTransaction(null)}
            />
          </div>

          <div className="col-lg-8">
            <TransactionList
              transactions={transactions}
              loading={loading}
              fromDate={fromDate}
              toDate={toDate}
              typeFilter={typeFilter}
              onFromDateChange={setFromDate}
              onToDateChange={setToDate}
              onTypeFilterChange={setTypeFilter}
              onClearFilters={handleClearFilters}
              onEdit={setEditingTransaction}
              onDelete={handleDeleteTransaction}
            />
          </div>
        </div>
      </main>

      <footer className="app-footer text-center py-3">
        <div className="container">
          Made by <strong>Krish Gehlot</strong> | MERN Stack Internship Project
        </div>
      </footer>
    </>
  );
}

export default App;
