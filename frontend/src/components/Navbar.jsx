function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar py-3">
      <div className="container">
        <span className="navbar-brand fw-bold d-flex align-items-center gap-2">
          <i className="bi bi-wallet2 fs-4"></i>
          <span>Expense Tracker</span>
        </span>
        <span className="navbar-text text-light small">
          <i className="bi bi-person-circle me-1"></i>
          Krish Gehlot | MERN Stack
        </span>
      </div>
    </nav>
  );
}

export default Navbar;
