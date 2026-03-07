


import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash, faCheckCircle } from '@fortawesome/free-solid-svg-icons';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

type Props = {};

function ResetPassword({}: Props) {
  const [showPass, setShowPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const password = watch("password");

  const onSubmit = (data: any) => {
    console.log("Validation Success:", data);
    
    // إظهار التوست المخصص عند نجاح الـ Validation والضغط على الزر
    toast.custom((t) => (
      <div
        className={`${
          t.visible ? 'animate-enter' : 'animate-leave'
        } bg-white shadow-lg rounded-4 p-4 text-center border`}
        style={{ maxWidth: '380px', width: '100%', zIndex: 9999 }}
      >
        <FontAwesomeIcon icon={faCheckCircle} className="text-success mb-3" style={{ fontSize: '3.5rem' }} />
        <h4 className="fw-bold text-dark">Success!</h4>
        <p className="text-muted small mb-4">
          Your password has been reset successfully. You can now use your new password to log in.
        </p>
        <button
          className="btn btn-primary w-100 py-2 fw-bold"
          onClick={() => {
            toast.dismiss(t.id);
            navigate('/login');
          }}
        >
          Go to Login
        </button>
      </div>
    ), {
      duration: Infinity, // لضمان بقاء التوست حتى يتفاعل معه المستخدم
      position: 'top-center',
    });
  };

  return (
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
                  minLength: { value: 8, message: "Min 8 characters." },
                  validate: {
                    hasUpper: (v) => /[A-Z]/.test(v) || "Must contain an uppercase letter.",
                    hasLower: (v) => /[a-z]/.test(v) || "Must contain a lowercase letter.",
                    hasNumber: (v) => /[0-9]/.test(v) || "Must contain a number.",
                    hasSpecial: (v) => /[!@#$%^&*()_+=\-[\]{}|;:'",.<>/?]/.test(v) || "Must contain a special character.",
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
                  required: "Confirmation required.",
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
  );
}

export default ResetPassword;
