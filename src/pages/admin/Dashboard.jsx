import Navbar from '../../components/Navbar';
import Sidebar from '../../components/Sidebar';
import { Outlet } from 'react-router-dom';

export default function Dashboard() {
  return (
    <div className="container-fluid p-0">
      <Navbar />

      <div className="d-flex" style={{ marginTop: "56px" }}>
        <div style={{ width: "270px" }}><Sidebar /></div>

        <div className="flex-grow-1 p-4 bg-light" style={{ minHeight: "100vh" }}><Outlet /></div>
      </div>
    </div>
  );
}