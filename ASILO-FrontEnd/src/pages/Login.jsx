import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      await login(formData);
      toast.success("Signed in successfully");
      navigate(location.state?.from || "/");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Invalid email or password."));
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-screen">
      <div className="container py-5">
        <div className="row justify-content-center align-items-center min-vh-100">
          <div className="col-lg-10">
            <div className="premium-shell rounded-5 p-4 p-lg-5">
              <div className="row g-5 align-items-center">
                
                {/* LEFT SIDE */}
                <div className="col-lg-6">
                  <div className="eyebrow mb-3">Welcome back</div>
                  <h1 className="display-4 fw-semibold mb-3">
                    Sign in to continue your Asilo journey.
                  </h1>
                </div>

                {/* RIGHT SIDE FORM */}
                <div className="col-lg-5 offset-lg-1">
                  <form className="d-grid gap-3" onSubmit={handleSubmit}>
                    
                    {/* EMAIL */}
                    <input
                      type="email"
                      className="form-control form-control-lg rounded-4 border-0 soft-input"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(event) =>
                        setFormData((current) => ({
                          ...current,
                          email: event.target.value,
                        }))
                      }
                      required
                    />

                    {/* PASSWORD WITH TOGGLE */}
                    <div className="position-relative">
                      <input
                        type={showPassword ? "text" : "password"}
                        className="form-control form-control-lg rounded-4 border-0 soft-input pe-5"
                        placeholder="Password"
                        value={formData.password}
                        onChange={(event) =>
                          setFormData((current) => ({
                            ...current,
                            password: event.target.value,
                          }))
                        }
                        required
                      />

                      <button
                        type="button"
                        className="position-absolute top-50 end-0 translate-middle-y me-3 p-0 border-0 bg-transparent"
                        onClick={() => setShowPassword((value) => !value)}
                      >
                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} />
                      </button>
                    </div>

                    {/* SUBMIT BUTTON */}
                    <button
                      className="btn btn-dark btn-lg rounded-pill"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Signing in…" : "Sign in"}
                    </button>
                  </form>

                  {/* SIGNUP LINK */}
                  <p className="text-secondary mt-4 mb-0">
                    New to Asilo?{" "}
                    <Link
                      className="link-dark fw-semibold text-decoration-none"
                      to="/signup"
                    >
                      Create an account
                    </Link>
                  </p>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}