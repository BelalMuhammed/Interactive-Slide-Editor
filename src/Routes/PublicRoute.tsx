import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';


const PublicRoute = () => {
  const token = useSelector((state: RootState) => state.auth.token) || localStorage.getItem('token');

  // إذا كان مسجل دخوله وحاول يروح للوجن، وّديه لصفحة السلايدات
  if (token) {
    return <Navigate to="/slides" replace />;
  }

  return <Outlet />;
};

export default PublicRoute;