import React, { useState, useCallback, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

const AUTH_STORAGE_KEY = "user";
const useAuth = () => {
  const [user, setUser] = useState(() => {
    try {
      const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);

      return storedUser ? JSON.parse(storedUser) : null;
      // eslint-disable-next-line no-unused-vars
    } catch (error) {
      return null;
    }
  });

  const login = (userData) => {
    setUser(userData);

    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(userData));
  };

  // Hàm Logout: Xóa thông tin user
  const logout = () => {
    setUser(null);
    localStorage.removeItem(AUTH_STORAGE_KEY);
  };

  return {
    user,
    isAuthenticated: !!user, // Kiểm tra xem user có tồn tại không
    login,
    logout,
  };
};
// =================================================================

export default function LoginPage() {
  const auth = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Chỉ thực hiện khi đã xác thực và có thông tin user
    if (auth.isAuthenticated && auth.user) {
      const userRole = auth.user.role; // Lấy role từ user object
      console.log(
        `Phát hiện đăng nhập thành công với role: ${userRole}. Đang chuyển hướng...`
      );

      // Điều hướng dựa trên role
      if (userRole === "ADMIN") {
        navigate("/admin", { replace: true });
      } else {
        // Mặc định cho customer và các role khác
        navigate("/", { replace: true });
      }
    }
  }, [auth.isAuthenticated, auth.user, navigate]); // Thêm auth.user để useEffect chạy lại khi có thông tin người dùng
  // ===========================================================================

  const handleLogin = useCallback(
    async (e) => {
      e.preventDefault();

      if (auth.isAuthenticated) return;

      setError(null);
      setIsLoading(true);

      const credentials = { email, password };
      const API_URL = "http://localhost:8080/auth/login";

      try {
        const response = await fetch(API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(credentials),
        });

        const data = await response.json();

        if (!response.ok) {
          const errorMessage =
            data.message ||
            data.error ||
            "Đăng nhập thất bại. Kiểm tra thông tin đăng nhập.";
          throw new Error(errorMessage);
        }

        auth.login(data);
      } catch (err) {
        console.error("Lỗi đăng nhập:", err.message);
        setError(err.message);
      } finally {
        setIsLoading(false);
      }
    },
    [email, password, auth]
  );

  return (
    <div className="hero bg-base-200 min-h-screen">
      <div className="hero-content flex-col lg:flex-row-reverse">
        <div className="text-center lg:text-left">
          <h1 className="text-5xl font-bold">Login now!</h1>
          <p className="py-6">
            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda
            excepturi exercitationem quasi. In deleniti eaque aut repudiandae et
            a id nisi.
          </p>
        </div>

        <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl">
          <form className="card-body" onSubmit={handleLogin}>
            <fieldset disabled={isLoading}>
              <div className="form-control">
                <label className="label">
                  <span className="label-text">Email</span>
                </label>
                <input
                  type="email"
                  className="input input-bordered w-full rounded-md"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div className="form-control mt-4">
                <label className="label">
                  <span className="label-text">Password</span>
                </label>
                <input
                  type="password"
                  className="input input-bordered w-full rounded-md"
                  placeholder="Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="alert alert-error mt-4 p-2 text-sm rounded-md"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="stroke-current shrink-0 h-6 w-6"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                  <span>"Đăng nhập thất bại!"</span>
                </div>
              )}

              <div className="mt-4 text-center text-sm text-gray-400">
                <span>You don’t have an account? </span>
                <Link
                  to="/register"
                  className="text-blue-400 hover:text-blue-300 font-medium"
                >
                  Register
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-neutral mt-4 w-full rounded-md"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <span className="loading loading-spinner"></span>
                    Đang đăng nhập...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </div>
  );
}
