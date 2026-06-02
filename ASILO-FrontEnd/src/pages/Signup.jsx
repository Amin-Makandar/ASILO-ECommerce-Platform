import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import { useAuth } from "../context/AuthContext";
import { getApiErrorMessage } from "../services/api";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false); // 👈 NEW STATE

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (formData.password.length < 8) {
      toast.error("Password must be at least 8 characters.");
      return;
    }

    setLoading(true);

    try {
      await signup(formData);
      toast.success("Account created successfully");
      navigate("/login");
    } catch (error) {
      toast.error(getApiErrorMessage(error, "Unable to create your account."));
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
                  <div className="eyebrow mb-3">Create account</div>
                  <h1 className="display-4 fw-semibold mb-3">
                    A premium storefront starts with a clean first step.
                  </h1>
                </div>

                {/* RIGHT SIDE FORM */}
                <div className="col-lg-5 offset-lg-1">
                  <form className="d-grid gap-3" onSubmit={handleSubmit}>

                    {/* NAME */}
                    <input
                      className="form-control form-control-lg rounded-4 border-0 soft-input"
                      placeholder="Full name"
                      value={formData.name}
                      onChange={(event) =>
                        setFormData((current) => ({
                          ...current,
                          name: event.target.value,
                        }))
                      }
                      required
                    />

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

                    {/* PASSWORD WITH EYE TOGGLE */}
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
                        onClick={() => setShowPassword((prev) => !prev)}
                      >
                        <i className={`bi ${showPassword ? "bi-eye-slash" : "bi-eye"}`} />
                      </button>
                    </div>

                    {/* SUBMIT */}
                    <button
                      className="btn btn-dark btn-lg rounded-pill"
                      type="submit"
                      disabled={loading}
                    >
                      {loading ? "Creating…" : "Create account"}
                    </button>
                  </form>

                  {/* LOGIN LINK */}
                  <p className="text-secondary mt-4 mb-0">
                    Already registered?{" "}
                    <Link
                      className="link-dark fw-semibold text-decoration-none"
                      to="/login"
                    >
                      Sign in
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