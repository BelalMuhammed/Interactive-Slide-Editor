

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEye, faEyeSlash } from '@fortawesome/free-solid-svg-icons';
import toast from 'react-hot-toast'; // 1. استيراد التوست

import "./Login.css";
import type { AppDispatch, RootState } from '../../../store/store';
import { loginUser } from '../../../features/auth/authSlice';

const Login: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const { isLoading, error } = useSelector((state: RootState) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    mode: "onTouched"
  });

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const onSubmit = (data: any) => {
    // 2. استخدام toast.promise للتعامل مع الـ Async Action بشكل احترافي
    const loginPromise = dispatch(loginUser({ email: data.email, password: data.password })).unwrap();

    toast.promise(
      loginPromise,
      {
        loading: 'Authenticating...',
        success: (res) => {
          if (res.status === "success") {
            navigate("/slides");
            return `Welcome back, ${res.user?.name || 'User'}!`;
          }
          return "Login successful!";
        },
        error: (err) => {
          // يمكن تخصيص الرسالة بناءً على نوع الخطأ من الـ API
          return err || "Invalid email or password";
        },
      },
      {
        style: {
          minWidth: '250px',
        },
        success: {
          duration: 4000,
          icon: '🔥',
        },
      }
    );
  };

  return (
    <div className="login-wrapper d-flex align-items-center justify-content-center">
      <div className="login-card shadow p-5">
        <h2 className="login-title mb-4">Log in</h2>

        {/* عرض رسالة الخطأ لو الـ API رجع Invalid credentials */}
        {error && <div className="alert alert-danger p-2 small text-center">{error}</div>}
        
        <form onSubmit={handleSubmit(onSubmit)}>
          {/* Email Input */}
          <div className="mb-4 text-start">
            <label className="form-label login-label">Email</label>
            <input 
              type="email" 
              className={`form-control login-input ${errors.email ? 'is-invalid' : ''}`}
              placeholder="Enter your Email" 
              {...register("email", { 
                required: "Email is required",
                maxLength: { value: 255, message: "Max 255 characters" },
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email format"
                }
              })}
            />
            {errors.email && <div className="invalid-feedback">{errors.email.message as string}</div>}
          </div>

          {/* Password Input */}
          <div className="mb-3 text-start">
            <label className="form-label login-label">Password</label>
            <div className="input-group">
              <input 
                type={showPassword ? "text" : "password"} 
                className={`form-control login-input border-end-0 ${errors.password ? 'is-invalid' : ''}`}
                placeholder="Enter your Password" 
                {...register("password", { 
                  required: "Password is required",
                  minLength: { value: 8, message: "Min 8 characters" },
                  maxLength: { value: 255, message: "Max 255 characters" }
                })}
              />
              <span 
                className="input-group-text bg-white border-start-0 cursor-pointer" 
                onClick={togglePasswordVisibility}
                style={{ cursor: 'pointer' }}
              >
                <FontAwesomeIcon 
                  icon={showPassword ? faEyeSlash : faEye} 
                  className="text-muted"
                />
              </span>
              {errors.password && <div className="invalid-feedback d-block">{errors.password.message as string}</div>}
            </div>
          </div>

          {/* Forgot Password */}
          <div className="text-start mb-4">
            <Link to="/reset-password"  className="forgot-password-link text-decoration-none">
              Forgot Password?
            </Link>
          </div>

          {/* Login Button */}
          <button 
            type="submit" 
            className="btn login-btn w-100 py-2 fw-bold text-white d-flex align-items-center justify-content-center"
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="spinner-border spinner-border-sm me-2"></span>
            ) : "Log in"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;