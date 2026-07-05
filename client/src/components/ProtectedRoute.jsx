import { Outlet } from 'react-router-dom';

// Placeholder route wrapper — authentication logic will be added in a later phase
const ProtectedRoute = () => {
  return <Outlet />;
};

export default ProtectedRoute;
