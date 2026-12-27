function TransactionList({
  transactions,
  loading,
  fromDate,
  toDate,
  typeFilter,
  onFromDateChange,
  onToDateChange,
  onTypeFilterChange,
  onClearFilters,
  onEdit,
  onDelete,
}) {
  // Format YYYY-MM-DD to DD-MM-YYYY for display
  const formatDate = (dateStr) => {
    if (!dateStr) return "";
    const [year, month, day] = dateStr.split("-");
    return `${day}-${month}-${year}`;
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  const hasFilters = fromDate || toDate || typeFilter !== "all";

  return (
    <div className="card shadow-sm section-card">
      <div className="card-header bg-white border-bottom py-3 d-flex flex-wrap align-items-center justify-content-between gap-2">
        <h5 className="mb-0 fw-semibold">
          <i className="bi bi-list-ul me-2 text-primary"></i>
          Transactions
        </h5>
        <span className="badge bg-secondary-subtle text-dark">
          {transactions.length} record{transactions.length !== 1 ? "s" : ""}
        </span>
      </div>

      {/* Filter Bar */}
      <div className="card-body border-bottom bg-light py-3">
        <div className="row g-2 align-items-end">
          <div className="col-sm-6 col-md-3">
            <label htmlFor="fromDate" className="form-label small fw-semibold mb-1">
              From Date
            </label>
            <input
              id="fromDate"
              type="date"
              className="form-control form-control-sm"
              value={fromDate}
              onChange={(e) => onFromDateChange(e.target.value)}
            />
          </div>

          <div className="col-sm-6 col-md-3">
            <label htmlFor="toDate" className="form-label small fw-semibold mb-1">
              To Date
            </label>
            <input
              id="toDate"
              type="date"
              className="form-control form-control-sm"
              value={toDate}
              onChange={(e) => onToDateChange(e.target.value)}
            />
          </div>

          <div className="col-sm-6 col-md-3">
            <label htmlFor="typeFilter" className="form-label small fw-semibold mb-1">
              Type
            </label>
            <select
              id="typeFilter"
              className="form-select form-select-sm"
              value={typeFilter}
              onChange={(e) => onTypeFilterChange(e.target.value)}
            >
              <option value="all">All</option>
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </div>

          <div className="col-sm-6 col-md-3 d-grid">
            <button
              type="button"
              className="btn btn-outline-secondary btn-sm"
              disabled={!hasFilters}
              onClick={onClearFilters}
            >
              Clear
            </button>
          </div>
        </div>
      </div>

      {/* Transaction Table */}
      <div className="card-body p-0">
        {loading ? (
          <div className="text-center py-5 text-muted">
            <div className="spinner-border spinner-border-sm me-2" role="status"></div>
            Loading transactions...
          </div>
        ) : transactions.length === 0 ? (
          <div className="text-center py-5 text-muted">
            <i className="bi bi-inbox fs-2 d-block mb-2"></i>
            <p className="mb-0">No transactions found.</p>
            {hasFilters && (
              <small>Try clearing the date or type filter.</small>
            )}
          </div>
        ) : (
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th>Date</th>
                  <th>Title</th>
                  <th>Category</th>
                  <th>Type</th>
                  <th className="text-end">Amount</th>
                  <th className="text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                {transactions.map((item) => (
                  <tr key={item._id}>
                    <td className="text-nowrap">{formatDate(item.date)}</td>
                    <td>
                      <div className="fw-semibold">{item.title}</div>
                      {item.note && (
                        <small className="text-muted">{item.note}</small>
                      )}
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">
                        {item.category}
                      </span>
                    </td>
                    <td>
                      <span
                        className={`badge ${
                          item.type === "income" ? "bg-success" : "bg-danger"
                        }`}
                      >
                        {item.type === "income" ? "Income" : "Expense"}
                      </span>
                    </td>
                    <td
                      className={`text-end fw-semibold text-nowrap ${
                        item.type === "income" ? "text-success" : "text-danger"
                      }`}
                    >
                      {item.type === "income" ? "+" : "-"} ₹{" "}
                      {formatAmount(item.amount)}
                    </td>
                    <td className="text-center text-nowrap">
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-primary me-1"
                        title="Edit"
                        onClick={() => onEdit(item)}
                      >
                        <i className="bi bi-pencil"></i>
                      </button>
                      <button
                        type="button"
                        className="btn btn-sm btn-outline-danger"
                        title="Delete"
                        onClick={() => onDelete(item._id)}
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default TransactionList;
