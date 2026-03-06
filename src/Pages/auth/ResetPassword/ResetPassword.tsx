import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React, { useState } from 'react'

type Props = {}

function ResetPassword({}: Props) {

    const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  return (
    <>
    
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="login-card shadow p-5 ">
        <h2 className="login-title mb-3">Reset Password</h2>
  
        
        <form>
          {/* New Password */}
          <div className="mb-4 text-start">
            <label className="form-label login-label">New Password</label>
            <div className="input-group">
              <input 
                type={showPass ? "text" : "password"} 
                className="form-control login-input border-end-0" 
                placeholder="Enter new password" 
              />
              <span 
                className="input-group-text bg-white border-start-0 cursor-pointer" 
                onClick={() => setShowPass(!showPass)}
              >
                <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} className="text-muted" />
              </span>
            </div>
          </div>

          {/* Confirm Password */}
          <div className="mb-5 text-start">
            <label className="form-label login-label">Confirm New Password</label>
            <div className="input-group">
              <input 
                type={showConfirmPass ? "text" : "password"} 
                className="form-control login-input border-end-0" 
                placeholder="Confirm your password" 
              />
              <span 
                className="input-group-text bg-white border-start-0 cursor-pointer" 
                onClick={() => setShowConfirmPass(!showConfirmPass)}
              >
                <FontAwesomeIcon icon={showConfirmPass ? faEyeSlash : faEye} className="text-muted" />
              </span>
            </div>
          </div>

          {/* Reset Button */}
          <button type="submit" className="btn login-btn w-100 py-2 fw-bold text-white">
            Reset Password
          </button>
          
          <div className="mt-4">
            <a href="/login" className="forgot-password-link text-decoration-none">
              Back to Log in
            </a>
          </div>
        </form>
      </div>
    </div>
    
    </>
  )
}

export default ResetPassword