import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../common/auth/AuthContext";
import { Lock, Phone, AlertCircle } from "lucide-react";
import DashboardLayout from "../../layout/DashboardLayout";

export default function Login() {
  const [form, setForm] = useState({ phone: "", password: "", remember: false });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");
    
    try {
      const result = await login(form.phone, form.password);
      if (!result.success) {
        setError(result.message);
      } else {
        navigate("/student-dashboard");
      }
    } catch (error) {
      setError("Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="flex justify-center items-center bg-[#F8F9FA] min-h-screen">
        <div className="flex md:flex-row flex-col shadow-xl border border-gray-200 rounded-xl w-full max-w-5xl overflow-hidden min-h-[600px] bg-white">
{/* Informative Side */}
          <div className="md:flex flex-col justify-center hidden bg-primary p-12 w-1/2 text-white">
            <div className="mb-8 w-20 h-20 relative group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-[#4A1580]/30 rounded-full blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <img 
                src="/assets/content/LOGO/Logo.png" 
                alt="IAIAC Learning Logo"
                className="w-full h-full object-contain relative z-10 transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            <h1 className="mb-4 font-heading font-bold text-4xl">
              IAIAC Learning
            </h1>
            <p className="mb-8 text-lg text-primary-100 leading-relaxed">
              Empowering the next generation of AI & digital innovation leaders through industry-focused education and practical training.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">01</span>
                </div>
                <p className="text-sm">Access to premium AI course content</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">02</span>
                </div>
                <p className="text-sm">Personalized student dashboard</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex justify-center items-center bg-white/10 rounded-full w-10 h-10">
                  <span className="font-bold text-sm">03</span>
                </div>
                <p className="text-sm">Interactive learning resources</p>
              </div>
            </div>
          </div>

{/* Login Form Side */}
          <div className="flex flex-col justify-center p-8 sm:p-12 w-full md:w-1/2">
            <div className="md:hidden flex justify-center mb-6 group">
              <img 
                src="/assets/content/LOGO/Logo.png" 
                alt="IAIAC Learning Logo"
                className="w-20 h-20 object-contain transition-transform duration-500 group-hover:scale-110"
              />
            </div>
            
            <div className="mb-8">
              <h2 className="font-bold text-text-primary text-3xl">Welcome Back</h2>
              <p className="mt-2 text-text-muted">Please enter your credentials to access your student portal.</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block mb-2 font-medium text-text-secondary text-sm">Phone Number / Student ID</label>
                <div className="relative">
                  <Phone className="top-3 left-3 absolute text-text-hint" size={18} />
                  <input
                    type="tel"
                    placeholder="Enter your phone or ID"
                    required
                    value={form.phone}
                    className="border-border focus:border-primary bg-bg-subtle p-3 pl-10 border rounded-lg focus:ring-1 focus:ring-primary w-full text-text-primary focus:outline-none transition-colors"
                    onChange={(e) => setForm({ ...form, phone: e.target.value.replace(/\D/g, "") })}
                  />
                </div>
              </div>

              <div>
                <label className="block mb-2 font-medium text-text-secondary text-sm">Password</label>
                <div className="relative">
                  <Lock className="top-3 left-3 absolute text-text-hint" size={18} />
                  <input
                    type="password"
                    placeholder="Enter your password"
                    required
                    value={form.password}
                    className="border-border focus:border-primary bg-bg-subtle p-3 pl-10 border rounded-lg focus:ring-1 focus:ring-primary w-full text-text-primary focus:outline-none transition-colors"
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center text-sm">
                <label className="flex items-center gap-2 cursor-pointer text-text-secondary hover:text-text-primary transition-colors">
                  <input
                    type="checkbox"
                    checked={form.remember}
                    onChange={(e) => setForm({ ...form, remember: e.target.checked })}
                    className="w-4 h-4 accent-primary rounded cursor-pointer"
                  />
                  Remember me
                </label>
                <Link to="/forgot-password" className="font-medium text-primary hover:underline">
                  Forgot password?
                </Link>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-error-bg p-3 border border-error/20 rounded-lg text-error text-sm">
                  <AlertCircle size={16} />
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={isLoading}
                className={`bg-primary py-3 rounded-lg w-full font-bold text-white transition-all duration-200 ${
                  isLoading ? "opacity-70 cursor-not-allowed" : "hover:bg-primary-dark active:transform active:scale-[0.98]"
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-2">
                    <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                    Authenticating...
                  </span>
                ) : (
                  "Login to Dashboard"
                )}
              </button>
            </form>

            <div className="mt-8 pt-8 border-t border-border-light">
              <p className="text-text-secondary text-sm text-center">
                Don't have an account?{" "}
                <Link to="/register" className="font-semibold text-primary hover:underline">
                  Create an account
                </Link>
              </p>
              
              <p className="mt-4 text-sm text-center">
                <Link to="/teacher-login" className="font-medium text-text-muted hover:text-accent transition-colors">
                  Faculty Access →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}