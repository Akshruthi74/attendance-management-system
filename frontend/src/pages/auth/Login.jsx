import "./Login.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../../services/api";

function Login() {

  const navigate = useNavigate();

  const [showPassword, setShowPassword] =
    useState(false);

  const [formData, setFormData] =
    useState({
      username: "",
      password: "",
      role: "",
    });

  const [errors, setErrors] =
    useState({});

  const [loading, setLoading] =
    useState(false);

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
        e.target.value,
    });

    setErrors({
      ...errors,
      [e.target.name]: "",
    });
  };

  const validateForm = () => {

    let newErrors = {};

    if (!formData.username.trim()) {
      newErrors.username =
        "Username is required";
    }

    if (!formData.password) {
      newErrors.password =
        "Password is required";
    }

    if (!formData.role) {
      newErrors.role =
        "Select a role";
    }

    setErrors(newErrors);

    return (
      Object.keys(newErrors)
        .length === 0
    );
  };

  const handleLogin = async (e) => {

    e.preventDefault();

    if (!validateForm())
      return;

    try {

      setLoading(true);

      const response =
        await API.post(
          "/auth/login",
          formData
        );

      if (
        response.data.success
      ) {

        localStorage.setItem(
          "user",
          JSON.stringify(
            response.data.user
          )
        );

        const role =
          response.data.user.role;

        if (role === "admin") {
          navigate(
            "/admin/dashboard"
          );
        }

        else if (
          role === "faculty"
        ) {
          navigate(
            "/faculty/dashboard"
          );
        }

        else if (
          role === "student"
        ) {
          navigate(
            "/student/dashboard"
          );
        }

      }

    }
    catch (error) {

      alert(
        error.response?.data?.message ||
        "Login Failed"
      );

    }
    finally {

      setLoading(false);

    }
  };

  return (

    <div className="login-page">

      <div className="login-card">

        <div className="login-banner">

          <div className="brand-title">
            ATTENDANCE & LEAVE TRACKER
          </div>

          <h1>
            Welcome Back
          </h1>

          <p>
            Sign in to continue
          </p>

        </div>

        <div className="login-content">

          <form
            onSubmit={
              handleLogin
            }
          >

            <label>
              Username
            </label>

            <input
              type="text"
              name="username"
              placeholder="Enter username"
              value={
                formData.username
              }
              onChange={
                handleChange
              }
            />

            {
              errors.username &&
              <p className="error-text">
                {errors.username}
              </p>
            }

            <label>
              Password
            </label>

            <div className="password-wrapper">

              <input
                type={
                  showPassword
                    ? "text"
                    : "password"
                }
                name="password"
                placeholder="Enter password"
                value={
                  formData.password
                }
                onChange={
                  handleChange
                }
              />

              <button
                type="button"
                className="show-btn"
                onClick={() =>
                  setShowPassword(
                    !showPassword
                  )
                }
              >
                {
                  showPassword
                    ? "Hide"
                    : "Show"
                }
              </button>

            </div>

            {
              errors.password &&
              <p className="error-text">
                {errors.password}
              </p>
            }

            <label>
              Role
            </label>

            <select
              name="role"
              value={
                formData.role
              }
              onChange={
                handleChange
              }
            >
              <option value="">
                Select Role
              </option>

              <option value="student">
                Student
              </option>

              <option value="faculty">
                Faculty
              </option>

              <option value="admin">
                Admin
              </option>

            </select>

            {
              errors.role &&
              <p className="error-text">
                {errors.role}
              </p>
            }

            <div className="form-options">

              <span className="remember">
                Remember Me
              </span>

              <span className="forgot">
                Forgot Password?
              </span>

            </div>

            <button
              className="login-btn"
              type="submit"
              disabled={loading}
            >
              {
                loading
                  ? "Logging in..."
                  : "Login"
              }
            </button>

          </form>

        </div>

      </div>

    </div>

  );
}

export default Login;