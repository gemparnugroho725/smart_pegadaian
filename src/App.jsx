
import React from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import Landing from './pages/Landing';
import DashboardLanding from './pages/DashboardLanding';
import CustomerDashboard from './pages/CustomerDashboard';
import Payment from './pages/Payment';
import OfficerDashboard from './pages/OfficerDashboard';
import RegulatorDashboard from './pages/RegulatorDashboard';
import ContractDetail from './pages/ContractDetail';
import LoginPage from './pages/LoginPage';
import { useAuth } from './components/AuthContext';


function RequireAuth({ role, children }) {
  const { user } = useAuth();
  const location = useLocation();
  if (!user) return <Navigate to="/login" state={{ from: location }} replace />;
  if (role && user.role !== role) return <Navigate to={`/${user.role}`} replace />;
  return children;
}

function App() {
  const { user } = useAuth();
  const navigate = useNavigate();
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/dashboard" element={<DashboardLanding />} />
      <Route path="/login" element={<LoginPage onLogin={() => {
        if (user) navigate(`/${user.role}`);
      }} />} />
      <Route path="/customer" element={
        <RequireAuth role="customer">
          <CustomerDashboard />
        </RequireAuth>
      } />
      <Route path="/customer/payment/:id" element={
        <RequireAuth role="customer">
          <Payment />
        </RequireAuth>
      } />
      <Route path="/officer/*" element={
        <RequireAuth role="officer">
          <OfficerDashboard />
        </RequireAuth>
      } />
      <Route path="/regulator/*" element={
        <RequireAuth role="regulator">
          <RegulatorDashboard />
        </RequireAuth>
      } />
      <Route path="/contract/:id" element={<ContractDetail />} />
    </Routes>
  );
}

export default App;
