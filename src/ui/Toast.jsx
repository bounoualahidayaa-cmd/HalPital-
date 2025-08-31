import React, { useEffect } from "react";
import { ToastContainer, toast, cssTransition } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Bell, CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";
import { useFetcher } from "react-router-dom";

// Custom Toast Container Component
export default function CustomToastContainer() {
  // Custom transition for toasts
  const slideTransition = cssTransition({
    enter: "animate-slide-in",
    exit: "animate-slide-out",
  });
  // useEffect(() => {}, []);

  return (
    <div className="toast-wrapper">
      <style jsx global>{`
        /* Custom animations */
        @keyframes slide-in {
          from {
            transform: translateX(100%);
            opacity: 0;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes slide-out {
          from {
            transform: translateX(0);
            opacity: 1;
          }
          to {
            transform: translateX(100%);
            opacity: 0;
          }
        }

        .animate-slide-in {
          animation: slide-in 0.3s forwards;
        }

        .animate-slide-out {
          animation: slide-out 0.3s forwards;
        }

        /* Custom styling for the toast container */
        .Toastify__toast-container {
          width: auto;
          max-width: 420px;
          padding: 0;
        }

        /* Base toast styling */
        .Toastify__toast {
          min-height: 0;
          padding: 0;
          border-radius: 0.75rem;
          margin-bottom: 1rem;
          overflow: hidden;
          transition: all 0.3s ease;
        }

        /* Light mode toasts */
        .light-toast {
          background: linear-gradient(to bottom right, #eff6ff, #f8fafc);
          color: #1e293b;
          border: 1px solid rgba(148, 163, 184, 0.2);
          backdrop-filter: blur(8px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06),
            0 2px 6px rgba(0, 0, 0, 0.04);
        }

        /* Dark mode toasts */
        .dark-toast {
          background: linear-gradient(to bottom right, #0f172a, #020617);
          color: #ffffff;
          border: 1px solid rgba(148, 163, 184, 0.1);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.25),
            0 2px 6px rgba(0, 0, 0, 0.15);
        }

        /* Toast types - success */
        .toast-success {
          border-left: 4px solid #10b981;
        }

        /* Toast types - error */
        .toast-error {
          border-left: 4px solid #ef4444;
        }

        /* Toast types - warning */
        .toast-warning {
          border-left: 4px solid #f59e0b;
        }

        /* Toast types - info */
        .toast-info {
          border-left: 4px solid #3b82f6;
        }

        /* Toast close button */
        .Toastify__close-button {
          color: inherit;
          opacity: 0.7;
          padding: 8px;
        }

        .Toastify__close-button:hover {
          opacity: 1;
        }

        /* Progress bar */
        .Toastify__progress-bar {
          height: 3px;
        }

        .progress-success {
          background: #10b981;
        }

        .progress-error {
          background: #ef4444;
        }

        .progress-warning {
          background: #f59e0b;
        }

        .progress-info {
          background: #3b82f6;
        }
      `}</style>

      <ToastContainer
        position="top-right"
        transition={slideTransition}
        autoClose={2000}
        hideProgressBar={true}
        newestOnTop
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        toastClassName={({ type }) => {
          const isDarkMode =
            window.matchMedia &&
            window.matchMedia("(prefers-color-scheme: dark)").matches;
          const baseClass = isDarkMode ? "dark-toast" : "light-toast";
          const typeClass = type ? `toast-${type}` : "";
          return `Toastify__toast ${baseClass} ${typeClass}`;
        }}
        progressClassName={({ type }) => {
          return type ? `progress-${type}` : "";
        }}
      />

      {/* Demo Buttons to show different toast types */}
    </div>
  );
}

// Custom Toast function
export const showToast = (type, title, message) => {
  const ToastContent = () => {
    // Select icon based on toast type
    const IconComponent =
      {
        success: CheckCircle,
        error: XCircle,
        warning: AlertTriangle,
        info: Info,
        default: Bell,
      }[type] || Bell;

    // Select color based on toast type
    const iconColor =
      {
        success: "#10B981",
        error: "#EF4444",
        warning: "#F59E0B",
        info: "#3B82F6",
        default: "#64748B",
      }[type] || "#64748B";

    return (
      <div className="flex items-start p-3">
        <div className="shrink-0 mr-3">
          <IconComponent color={iconColor} size={20} />
        </div>
        <div className="flex-1">
          <h4 className="font-medium text-sm">{title}</h4>
          <p className="text-xs opacity-80 mt-1">{message}</p>
        </div>
      </div>
    );
  };

  toast[type](<ToastContent />, {
    icon: false, // We're using our own icons
  });
};
