
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import Login from './Pages/auth/Login/Login'
import ResetPassword from './Pages/auth/ResetPassword/ResetPassword'
import SlideEditor from './Pages/SlideEditor/SlideEditor'
import SlideList from './Pages/SlideList/SlideList'
import Navbar from './Components/Navbar/Navbar';


function App() {


  return (
    <>

 


<Router>
      <Routes>
        {/* صفحات الـ Auth (بدون Navbar) */}
        <Route path="/login" element={<Login />} />
        <Route path="/reset-password" element={<ResetPassword />} />
<Route path="/SlideEditor/:id" element={ <> <Navbar /> <SlideEditor /> </> } />

        {/* صفحات الداشبورد (مع Navbar) */}
        <Route 
          path="/slides" 
          element={ 
            <>
              <Navbar />
              <SlideList />
            </>

            
          } 
          
        />

        {/* تحويل أي مسار غير معروف لصفحة اللوجن */}
        <Route path="/" element={<Navigate to="/login" />} />
      </Routes>
    </Router>


    </>
  )
}

export default App
