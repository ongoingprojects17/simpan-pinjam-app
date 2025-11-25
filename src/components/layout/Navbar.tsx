import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../hooks/redux";
import { logoutStart, logoutSuccess } from "../../redux/slices/authSlice";
import { useToast } from "../common/ToastProvider";
import { LogOut } from "lucide-react";

export default function Navbar() {
  const { user } = useAppSelector((state) => state.auth);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { showSuccess, showError } = useToast();

  const handleLogout = async () => {
    dispatch(logoutStart());

    try {
      //simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      dispatch(logoutSuccess());
      showSuccess("Logout berhasil!");
      navigate("/login", { replace: true });
    } catch (error) {
      showError("Logout gagal");
    }
  };
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between p-5">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Selamat datang kembali, {user?.name}!
          </p>
        </div>

        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="font-medium text-gray-900">{user?.name}</p>
            <p className="text-sm text-gray-500 capitalize">{user?.role}</p>
          </div>

          <button
            onClick={handleLogout}
            className="btn-secondary flex items-center space-x-2"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </div>
  );
}
