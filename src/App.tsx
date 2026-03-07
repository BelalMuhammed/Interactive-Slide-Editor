

import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './Pages/auth/Login/Login'
import ResetPassword from './Pages/auth/ResetPassword/ResetPassword'
import SlideEditor from './Pages/SlideEditor/SlideEditor'
import SlideList from './Pages/SlideList/SlideList'
import PublicRoute from './Routes/PublicRoute';
import ProtectedRoute from './Routes/ProtectedRoute';
import { Toaster } from 'react-hot-toast';



function App() {
  return (
    <>

    <Toaster position="bottom-right" reverseOrder={false} />
     <Router>
      <Routes>
       
        <Route element={<PublicRoute />}>
          <Route path="/login" element={<Login />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

     
        <Route element={<ProtectedRoute />}>
          <Route path="/slides" element={<><SlideList /></>} />
          <Route path="/SlideEditor/:id" element={<><SlideEditor /></>} />
          
          <Route path="/" element={<Navigate to="/slides" replace />} />
        </Route>

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </Router>
    </>
    
   
  )
}

export default App;
