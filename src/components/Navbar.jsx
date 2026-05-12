import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();
  const loginUsername = localStorage.getItem("userName");
  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-sm px-4 fixed-top">

      <Link className="navbar-brand fw-bold" to="/dashboard">
        🛒 Inventory
      </Link>

      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">

        <ul className="navbar-nav me-auto">
       
          
        </ul>

        <div className="d-flex align-items-center">
          <span className="text-white me-3">👤 {loginUsername.toUpperCase()}</span>

          {/*<button onClick={logout} className="btn btn-danger btn-sm">
            Logout
          </button>*/}
        </div>

      </div>
    </nav>
  );
}