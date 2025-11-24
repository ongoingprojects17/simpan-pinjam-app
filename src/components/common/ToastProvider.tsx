import React from "react";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const ToastProvider: React.FC = () => {
  return (
    <ToastContainer
      position="top-right"
      autoClose={5000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
      className="z-50"
    />
  );
};

// Custom toast hooks
import { toast } from "react-toastify";

export const useToast = () => {
  const showSuccess = (message: string) => {
    toast.success(message, {
      position: "top-right",
      className: "bg-green-50 text-green-800 border border-green-200",
    });
  };

  const showError = (message: string) => {
    toast.error(message, {
      position: "top-right",
      className: "bg-red-50 text-red-800 border border-red-200",
    });
  };

  const showWarning = (message: string) => {
    toast.warning(message, {
      position: "top-right",
      className: "bg-yellow-50 text-yellow-800 border border-yellow-200",
    });
  };

  const showInfo = (message: string) => {
    toast.info(message, {
      position: "top-right",
      className: "bg-blue-50 text-blue-800 border border-blue-200",
    });
  };

  return {
    showSuccess,
    showError,
    showWarning,
    showInfo,
  };
};
