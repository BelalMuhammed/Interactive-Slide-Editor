import { Navigate, Outlet } from 'react-router-dom';
import { useSelector } from 'react-redux';
import type { RootState } from '../store/store';
import Navbar from '../Components/Navbar/Navbar';


const ProtectedRoute = () => {

  const token = useSelector((state: RootState) => state.auth.token) || localStorage.getItem('token');


  if (!token) {
    return <Navigate to="/login" replace />;
  }


  return(
  <>
    <Navbar />
    <Outlet /> 
  </>
);
};

export default ProtectedRoute;