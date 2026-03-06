import React, { useState } from 'react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import "./Login.css";
type Props = {}

const Login = (props: Props) => {

    const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <>
    
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="login-card shadow p-5">
        <h2 className="login-title mb-4">Log in</h2>
        
        <form>
          {/* Email Input */}
          <div className="mb-4 text-start">
            <label className="form-label login-label">Email</label>
            <input 
              type="email" 
              className="form-control login-input" 
              placeholder="Enter your Email" 
            />
          </div>

          {/* Password Input */}
          <div className="mb-3 text-start">
            <label className="form-label login-label">Password</label>
            <div className="input-group">
              <input 
                type={showPassword ? "text" : "password"} 
                className="form-control login-input border-end-0" 
                placeholder="Enter your Password" 
              />
              <span 
                className="input-group-text bg-white border-start-0 cursor-pointer" 
                onClick={togglePasswordVisibility}
              >
                <FontAwesomeIcon 
                  icon={showPassword ? faEyeSlash : faEye} 
                  className="text-muted"
                />
              </span>
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-start mb-4">
            <a href="#" className="forgot-password-link text-decoration-none">
              Forgot Password?
            </a>
          </div>

          {/* Login Button */}
          <button type="submit" className="btn login-btn w-100 py-2 fw-bold text-white">
            Log in
          </button>
        </form>
      </div>
    </div>
    
    </>
  )
}

export default Login