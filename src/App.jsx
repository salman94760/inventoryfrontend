import { useState } from 'react';
import {Routes,Route} from 'react-router-dom';
import ProtectedRoute from "./components/ProtectedRoute";

// admin pages
import Register from './pages/admin/Register';
import Login from './pages/admin/Login';
import Dashboard from './pages/admin/Dashboard';
import DashboardHome from './pages/admin/DashboardHome';
import Reports from './pages/admin/Reports';

// import pages
import CreatePage from './pages/Create';
import EditPage from './pages/Edit';
import ShowPage from './pages/Show';
import View from './pages/MaterialView';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route path="/register" element={<Register/>} />
      <Route path="/login" element={<Login/>} />

      <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>}>
        <Route index element={<DashboardHome />} />
        <Route path="items/report" element={<Reports />} />
        <Route path="items" element={<ShowPage />} />
        <Route path="items/add" element={<CreatePage />} />
        <Route path="items/edit/:id" element={<EditPage />} />
        <Route path="items/view/:id" element={<View />} />
      </Route>

    </Routes>
    </>
  )
}

export default App
