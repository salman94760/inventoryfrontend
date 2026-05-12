import SideBarItems from './SidebarItem';
import { Link,useNavigate } from 'react-router-dom';

export default function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate('/login');

  };

  return (
    <div className="d-flex">
      <div
        className="sidebar bg-dark text-white p-3"
        style={{
          width: "270px",
          height: "100vh",
          position: "fixed",
          top: 55,
          left: 0
        }}
      >
        <ul className="nav flex-column">
          <SideBarItems url="/dashboard" text="📊 Dashboard" />
          <SideBarItems url="items" text="📦 Items" />
          <SideBarItems url="items/add" text="➕ Add Item" />
          <SideBarItems url="items/report" text="📄 Reports" />
        </ul>

        <button onClick={logout} className="btn btn-danger w-100 mt-4">
          Logout
        </button>
      </div>
    </div>
  );
}