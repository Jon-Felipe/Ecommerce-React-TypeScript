import { Navigate, Outlet } from 'react-router';
import { useSelector } from 'react-redux';
import type { RootState } from '../../store';

function ProtectedRoute() {
  const { user } = useSelector((state: RootState) => state.user);

  if (!user) {
    return <Navigate to='/login' replace />;
  }
  return <Outlet />;
}

export default ProtectedRoute;
