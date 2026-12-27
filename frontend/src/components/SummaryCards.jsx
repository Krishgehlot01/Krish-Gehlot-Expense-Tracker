function SummaryCards({ totalIncome, totalExpense, balance }) {
  // Format numbers in Indian Rupee format (e.g., 12,000.00)
  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(amount);
  };

  return (
    <div className="row g-3 mb-4">
      {/* Total Income */}
      <div className="col-md-4">
        <div className="card shadow-sm summary-card income-card h-100">
          <div className="card-body d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted mb-1 small fw-semibold text-uppercase">
                Total Income
              </p>
              <h4 className="mb-0 fw-bold text-success">
                ₹ {formatAmount(totalIncome)}
              </h4>
            </div>
            <div className="summary-icon bg-success bg-opacity-10 text-success">
              <i className="bi bi-arrow-down-left"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Total Expense */}
      <div className="col-md-4">
        <div className="card shadow-sm summary-card expense-card h-100">
          <div className="card-body d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted mb-1 small fw-semibold text-uppercase">
                Total Expense
              </p>
              <h4 className="mb-0 fw-bold text-danger">
                ₹ {formatAmount(totalExpense)}
              </h4>
            </div>
            <div className="summary-icon bg-danger bg-opacity-10 text-danger">
              <i className="bi bi-arrow-up-right"></i>
            </div>
          </div>
        </div>
      </div>

      {/* Remaining Balance */}
      <div className="col-md-4">
        <div className="card shadow-sm summary-card balance-card h-100">
          <div className="card-body d-flex align-items-center justify-content-between">
            <div>
              <p className="text-muted mb-1 small fw-semibold text-uppercase">
                Remaining Balance
              </p>
              <h4
                className={`mb-0 fw-bold ${
                  balance >= 0 ? "text-primary" : "text-danger"
                }`}
              >
                ₹ {formatAmount(balance)}
              </h4>
            </div>
            <div className="summary-icon bg-primary bg-opacity-10 text-primary">
              <i className="bi bi-cash-coin"></i>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SummaryCards;
