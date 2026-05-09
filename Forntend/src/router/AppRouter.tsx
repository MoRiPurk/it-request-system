import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom';

import Login from '../pages/Login';
import Dashboard from '../pages/Dashboard';
import EmployeeDashboard from '../pages/EmployeeDashboard';
import Equipments from '../pages/Equipments';
import { getStoredUser } from '../services/auth';

function ProtectedRoute({ children }: any) {
  const token = localStorage.getItem('token');

  if (!token) {
    return <Navigate to="/" />;
  }

  return children;
}

function RoleDashboard() {
  const user = getStoredUser();

  if (!user) {
    return <Navigate to="/" />;
  }

  return user.role === 'admin' ? <Dashboard /> : <EmployeeDashboard />;
}

export default function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <RoleDashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/equipments"
          element={
            <ProtectedRoute>
              <Equipments />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}