// import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
// import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
// import React, { useState } from 'react'

// type Props = {}

// function ResetPassword({}: Props) {

//     const [showPass, setShowPass] = useState(false);
//   const [showConfirmPass, setShowConfirmPass] = useState(false);
//   return (
//     <>
    
//     <div className="login-wrapper d-flex align-items-center justify-content-center">
//       <div className="login-card shadow p-5 ">
//         <h2 className="login-title mb-3">Reset Password</h2>
  
        
//         <form>
//           {/* New Password */}
//           <div className="mb-4 text-start">
//             <label className="form-label login-label">New Password</label>
//             <div className="input-group">
//               <input 
//                 type={showPass ? "text" : "password"} 
//                 className="form-control login-input border-end-0" 
//                 placeholder="Enter new password" 
//               />
//               <span 
//                 className="input-group-text bg-white border-start-0 cursor-pointer" 
//                 onClick={() => setShowPass(!showPass)}
//               >
//                 <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} className="text-muted" />
//               </span>
//             </div>
//           </div>

//           {/* Confirm Password */}
//           <div className="mb-5 text-start">
//             <label className="form-label login-label">Confirm New Password</label>
//             <div className="input-group">
//               <input 
//                 type={showConfirmPass ? "text" : "password"} 
//                 className="form-control login-input border-end-0" 
//                 placeholder="Confirm your password" 
//               />
//               <span 
//                 className="input-group-text bg-white border-start-0 cursor-pointer" 
//                 onClick={() => setShowConfirmPass(!showConfirmPass)}
//               >
//                 <FontAwesomeIcon icon={showConfirmPass ? faEyeSlash : faEye} className="text-muted" />
//               </span>
//             </div>
//           </div>

//           {/* Reset Button */}
//           <button type="submit" className="btn login-btn w-100 py-2 fw-bold text-white">
//             Reset Password
//           </button>
          
//           <div className="mt-4">
//             <a href="/login" className="forgot-password-link text-decoration-none">
//               Back to Log in
//             </a>
//           </div>
//         </form>
//       </div>
//     </div>
    
//     </>
//   )
// }

// export default ResetPassword


import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
// import "./Login.css"; // سنستخدم نفس التنسيقات

type Props = {};

function ResetPassword({}: Props) {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange", // التحقق أثناء الكتابة كما هو مطلوب
  });

  // لمراقبة قيمة كلمة السر لمقارنتها بكلمة التأكيد
  const password = watch("password");

  const onSubmit = (data: any) => {
    console.log("Validation Success:", data);
    setShowSuccessModal(true); // إظهار المودال عند النجاح
  };

  return (
    <>
      <div className="login-wrapper d-flex align-items-center justify-content-center">
        <div className="login-card shadow p-5">
          <h2 className="login-title mb-3">Reset Password</h2>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* New Password */}
            <div className="mb-4 text-start">
              <label className="form-label login-label">New Password</label>
              <div className="input-group">
                <input
                  type={showPass ? "text" : "password"}
                  className={`form-control login-input border-end-0 ${errors.password ? 'is-invalid' : ''}`}
                  placeholder="Enter new password"
                  {...register("password", {
                    required: "Password is required.",
                    minLength: { value: 8, message: "Password must be at least 8 characters long." },
                    maxLength: { value: 64, message: "Password cannot exceed 64 characters." },
                    validate: {
                      hasUpper: (v) => /[A-Z]/.test(v) || "Password must contain at least one uppercase letter.",
                      hasLower: (v) => /[a-z]/.test(v) || "Password must contain at least one lowercase letter.",
                      hasNumber: (v) => /[0-9]/.test(v) || "Password must contain at least one number.",
                      hasSpecial: (v) => /[!@#$%^&*()_+=\-[\]{}|;:'",.<>/?]/.test(v) || "Password must contain at least one special character.",
                    }
                  })}
                />
                <span
                  className="input-group-text bg-white border-start-0 cursor-pointer"
                  onClick={() => setShowPass(!showPass)}
                  style={{ cursor: 'pointer' }}
                >
                  <FontAwesomeIcon icon={showPass ? faEyeSlash : faEye} className="text-muted" />
                </span>
                {errors.password && <div className="invalid-feedback d-block">{errors.password.message as string}</div>}
              </div>
            </div>

            {/* Confirm Password */}
            <div className="mb-5 text-start">
              <label className="form-label login-label">Confirm New Password</label>
              <div className="input-group">
                <input
                  type={showConfirmPass ? "text" : "password"}
                  className={`form-control login-input border-end-0 ${errors.confirmPassword ? 'is-invalid' : ''}`}
                  placeholder="Confirm your password"
                  {...register("confirmPassword", {
                    required: "Confirmation Password is required.",
                    validate: (value) => value === password || "Passwords do not match."
                  })}
                />
                <span
                  className="input-group-text bg-white border-start-0 cursor-pointer"
                  onClick={() => setShowConfirmPass(!showConfirmPass)}
                  style={{ cursor: 'pointer' }}
                >
                  <FontAwesomeIcon icon={showConfirmPass ? faEyeSlash : faEye} className="text-muted" />
                </span>
                {errors.confirmPassword && <div className="invalid-feedback d-block">{errors.confirmPassword.message as string}</div>}
              </div>
            </div>

            {/* Reset Button */}
            <button type="submit" className="btn login-btn w-100 py-2 fw-bold text-white shadow-sm">
              Reset Password
            </button>

            <div className="mt-4">
              <Link to="/login" className="forgot-password-link text-decoration-none small">
                Back to Log in
              </Link>
            </div>
          </form>
        </div>
      </div>

      {/* Success Modal - Custom Implementation */}
      {showSuccessModal && (
        <div className="modal-overlay d-flex align-items-center justify-content-center" 
             style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 1050 }}>
          <div className="modal-content bg-white p-4 rounded-4 shadow-lg text-center" style={{ maxWidth: '400px' }}>
            <FontAwesomeIcon icon={faCheckCircle} className="text-success mb-3" style={{ fontSize: '3rem' }} />
            <h3 className="h5 mb-3">Password Reset Successfully!</h3>
            <p className="text-muted small mb-4">Your front-end validation passed. You can now log in with your new password.</p>
            <button className="btn btn-primary w-100" onClick={() => (window.location.href = '/login')}>
              Go to Login
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default ResetPassword;