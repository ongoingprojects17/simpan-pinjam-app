import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, Mail, Building2 } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "./../../redux/slices/authSlice";
import { useToast } from "../../components/common/ToastProvider";

// Validation schema dengan Zod
const loginSchema = z.object({
  email: z.string().email("Email harus valid").min(1, "Email wajib diisi"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

type LoginFormData = z.infer<typeof loginSchema>;

const Login: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { showSuccess, showError } = useToast();

  const { loading, isAuthenticated } = useAppSelector((state) => state.auth);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "dev@app.com",
      password: "dev12345",
    },
  });

  // Redirect jika sudah login
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const onSubmit = async (data: LoginFormData) => {
    dispatch(loginStart());

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1500));

      // Mock authentication - in real app, this would be Firebase auth
      if (data.email === "dev@app.com" && data.password === "dev12345") {
        const user = {
          id: "1",
          email: data.email,
          name: "Developer Admin",
          role: "superadmin" as const,
          isActive: true,
          createdAt: new Date(),
          updatedAt: new Date(),
          createdBy: "system",
          lastLogin: new Date(),
          avatar: "",
        };

        dispatch(loginSuccess(user));
        showSuccess("Login berhasil!");

        // Redirect to dashboard
        setTimeout(() => {
          navigate("/dashboard", { replace: true });
        }, 500);
      } else {
        throw new Error("Email atau password salah");
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : "Login gagal";
      dispatch(loginFailure(message));
      showError(message);
    }
  };

  const fillDevCredentials = () => {
    setValue("email", "dev@app.com");
    setValue("password", "dev12345");
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 via-white to-primary-100 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Logo & Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-lg">
              <Building2 className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Simpan Pinjam
          </h1>
          <p className="text-gray-600">Sistem Manajemen Koperasi Modern</p>
        </motion.div>

        {/* Login Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="card shadow-2xl border-0"
        >
          <div className="p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-semibold text-gray-900">
                Masuk ke Akun
              </h2>
              <p className="text-gray-600 mt-2">
                Selamat datang kembali! Silakan masuk ke akun Anda.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="email" className="form-label">
                  <Mail className="w-4 h-4 inline mr-2" />
                  Alamat Email
                </label>
                <div className="relative">
                  <input
                    {...register("email")}
                    type="email"
                    id="email"
                    className={`form-input pl-10 ${
                      errors.email
                        ? "border-error-500 focus:ring-error-500"
                        : ""
                    }`}
                    placeholder="masukkan email Anda"
                    disabled={loading}
                  />
                  <Mail className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                </div>
                {errors.email && (
                  <p className="form-error">{errors.email.message}</p>
                )}
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="form-label">
                  <Lock className="w-4 h-4 inline mr-2" />
                  Password
                </label>
                <div className="relative">
                  <input
                    {...register("password")}
                    type={showPassword ? "text" : "password"}
                    id="password"
                    className={`form-input pl-10 pr-10 ${
                      errors.password
                        ? "border-error-500 focus:ring-error-500"
                        : ""
                    }`}
                    placeholder="masukkan password Anda"
                    disabled={loading}
                  />
                  <Lock className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                    disabled={loading}
                  >
                    {showPassword ? (
                      <EyeOff className="w-5 h-5" />
                    ) : (
                      <Eye className="w-5 h-5" />
                    )}
                  </button>
                </div>
                {errors.password && (
                  <p className="form-error">{errors.password.message}</p>
                )}
              </div>

              {/* Dev Credentials Helper */}
              <div className="bg-primary-50 border border-primary-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-primary-900">
                      Akun Developer
                    </p>
                    <p className="text-sm text-primary-700">
                      Email: dev@app.com | Password: dev12345
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={fillDevCredentials}
                    className="btn-secondary text-xs"
                    disabled={loading}
                  >
                    Isi Otomatis
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="btn-primary w-full py-3 text-lg font-semibold relative"
              >
                {loading ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin mr-2" />
                    Memproses...
                  </>
                ) : (
                  "Masuk"
                )}
              </button>
            </form>

            {/* Additional Info */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <div className="text-center">
                <p className="text-sm text-gray-600">
                  Demo aplikasi koperasi simpan pinjam modern dengan fitur
                  lengkap
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-8"
        >
          <p className="text-sm text-gray-500">
            © 2024 Simpan Pinjam App. All rights reserved.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
