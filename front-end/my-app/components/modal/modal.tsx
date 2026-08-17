"use client";

import { useEffect, useCallback, useSyncExternalStore, ReactNode } from "react";
import { createPortal } from "react-dom";

export type ModalSize = "sm" | "md" | "lg" | "xl" | "2xl" | "full";
export type ModalVariant = "default" | "danger" | "warning" | "success" | "info";

export interface ModalProps {
  /** Trang thái đóng/mở modal */
  isOpen: boolean;
  /** Hàm gọi khi đóng modal */
  onClose: () => void;
  /** Tiêu đề modal */
  title?: ReactNode;
  /** Mô tả ngắn dưới tiêu đề */
  description?: ReactNode;
  /** Icon hiển thị cạnh tiêu đề */
  icon?: ReactNode;
  /** Nội dung chính của Modal */
  children?: ReactNode;
  /** Footer tùy chỉnh. Nếu không truyền sẽ hiển thị footer mặc định (Cancel / Confirm) khi có onConfirm */
  footer?: ReactNode;
  /** Kích thước modal (sm, md, lg, xl, 2xl, full) */
  size?: ModalSize;
  /** Chủ đề màu sắc (default, danger, warning, success, info) */
  variant?: ModalVariant;
  /** Cho phép đóng khi click ra ngoài backdrop (Default: true) */
  closeOnOverlayClick?: boolean;
  /** Cho phép đóng khi nhấn phím ESC (Default: true) */
  closeOnEsc?: boolean;
  /** Hiển thị nút 'X' ở góc phải (Default: true) */
  showCloseButton?: boolean;

  // Cấu hình nhanh cho nút Confirm / Cancel (Nút hành động đồng bộ)
  onConfirm?: () => void | Promise<void>;
  confirmText?: string;
  cancelText?: string;
  isLoadingConfirm?: boolean;
  isConfirmDisabled?: boolean;
}

const variantStyles: Record<
  ModalVariant,
  {
    iconBg: string;
    iconText: string;
    borderAccent: string;
    confirmBtn: string;
  }
> = {
  default: {
    iconBg: "bg-indigo-500/10 border-indigo-500/20",
    iconText: "text-indigo-400",
    borderAccent: "from-indigo-500/20 to-transparent",
    confirmBtn:
      "bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30 focus:ring-indigo-500",
  },
  danger: {
    iconBg: "bg-rose-500/10 border-rose-500/20",
    iconText: "text-rose-400",
    borderAccent: "from-rose-500/20 to-transparent",
    confirmBtn:
      "bg-rose-600 hover:bg-rose-500 text-white shadow-rose-600/30 focus:ring-rose-500",
  },
  warning: {
    iconBg: "bg-amber-500/10 border-amber-500/20",
    iconText: "text-amber-400",
    borderAccent: "from-amber-500/20 to-transparent",
    confirmBtn:
      "bg-amber-600 hover:bg-amber-500 text-white shadow-amber-600/30 focus:ring-amber-500",
  },
  success: {
    iconBg: "bg-emerald-500/10 border-emerald-500/20",
    iconText: "text-emerald-400",
    borderAccent: "from-emerald-500/20 to-transparent",
    confirmBtn:
      "bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30 focus:ring-emerald-500",
  },
  info: {
    iconBg: "bg-cyan-500/10 border-cyan-500/20",
    iconText: "text-cyan-400",
    borderAccent: "from-cyan-500/20 to-transparent",
    confirmBtn:
      "bg-cyan-600 hover:bg-cyan-500 text-white shadow-cyan-600/30 focus:ring-cyan-500",
  },
};

const sizeClasses: Record<ModalSize, string> = {
  sm: "max-w-md",
  md: "max-w-lg",
  lg: "max-w-2xl",
  xl: "max-w-4xl",
  "2xl": "max-w-6xl",
  full: "max-w-[calc(100vw-2rem)] h-[calc(100vh-2rem)] flex flex-col",
};

const emptySubscribe = () => () => {};
function useIsClient() {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

export default function Modal({
  isOpen,
  onClose,
  title,
  description,
  icon,
  children,
  footer,
  size = "md",
  variant = "default",
  closeOnOverlayClick = true,
  closeOnEsc = true,
  showCloseButton = true,
  onConfirm,
  confirmText = "Xác nhận",
  cancelText = "Hủy",
  isLoadingConfirm = false,
  isConfirmDisabled = false,
}: ModalProps) {
  const isClient = useIsClient();

  // Khóa cuộn trang khi modal mở
  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Đóng bằng phím ESC
  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (closeOnEsc && e.key === "Escape" && isOpen) {
        onClose();
      }
    },
    [closeOnEsc, isOpen, onClose]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  if (!isClient || !isOpen) return null;

  const currentVariant = variantStyles[variant];

  // Icon mặc định dựa trên variant nếu người dùng không truyền icon thủ công
  const renderDefaultIcon = () => {
    if (icon) return icon;
    switch (variant) {
      case "danger":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        );
      case "warning":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "success":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      case "info":
        return (
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        );
      default:
        return null;
    }
  };

  const activeIcon = renderDefaultIcon();

  const modalContent = (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
      aria-labelledby="modal-title"
      role="dialog"
      aria-modal="true"
    >
      {/* CSS Keyframes animation */}
      <style>{`
        @keyframes modalBackdropFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalContentZoomIn {
          from { opacity: 0; transform: scale(0.95) translateY(8px); }
          to { opacity: 1; transform: scale(1) translateY(0); }
        }
        .animate-backdrop {
          animation: modalBackdropFadeIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-content {
          animation: modalContentZoomIn 0.2s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>

      {/* 1. Backdrop Overlay */}
      <div
        className="fixed inset-0 bg-slate-950/75 backdrop-blur-sm animate-backdrop"
        onClick={() => {
          if (closeOnOverlayClick) onClose();
        }}
      />

      {/* 2. Modal Box Container */}
      <div
        className={`relative w-full ${sizeClasses[size]} bg-slate-900 border border-slate-800 text-slate-100 rounded-2xl shadow-2xl overflow-hidden animate-content`}
      >
        {/* Viền sáng gradient ở phía trên modal */}
        <div className={`h-1 w-full bg-gradient-to-r ${currentVariant.borderAccent}`} />

        {/* 3. Header Section */}
        {(title || showCloseButton) && (
          <div className="flex items-start justify-between px-6 pt-6 pb-4 border-b border-slate-800/80">
            <div className="flex items-start space-x-3.5 pr-6">
              {activeIcon && (
                <div
                  className={`p-2.5 rounded-xl border ${currentVariant.iconBg} ${currentVariant.iconText} shrink-0 mt-0.5 shadow-inner`}
                >
                  {activeIcon}
                </div>
              )}
              <div>
                {title && (
                  <h3
                    id="modal-title"
                    className="text-lg font-bold text-white tracking-tight leading-snug"
                  >
                    {title}
                  </h3>
                )}
                {description && (
                  <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                    {description}
                  </p>
                )}
              </div>
            </div>

            {/* Close Button 'X' */}
            {showCloseButton && (
              <button
                onClick={onClose}
                type="button"
                className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-700"
                aria-label="Đóng modal"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            )}
          </div>
        )}

        {/* 4. Modal Body */}
        {children && (
          <div
            className={`px-6 py-5 overflow-y-auto max-h-[70vh] text-slate-300 text-sm leading-relaxed ${
              size === "full" ? "flex-1" : ""
            }`}
          >
            {children}
          </div>
        )}

        {/* 5. Modal Footer */}
        {footer !== undefined ? (
          footer && (
            <div className="px-6 py-4 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-end space-x-3">
              {footer}
            </div>
          )
        ) : (
          <div className="px-6 py-4 bg-slate-900/90 border-t border-slate-800/80 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              disabled={isLoadingConfirm}
              className="px-4 py-2 text-xs font-semibold rounded-xl text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-700 transition-all focus:outline-none focus:ring-2 focus:ring-slate-700 disabled:opacity-50"
            >
              {cancelText}
            </button>

            {onConfirm && (
              <button
                type="button"
                onClick={() => {
                  void onConfirm();
                }}
                disabled={isLoadingConfirm || isConfirmDisabled}
                className={`inline-flex items-center space-x-2 px-4 py-2 text-xs font-semibold rounded-xl shadow-lg transition-all focus:outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed ${currentVariant.confirmBtn}`}
              >
                  {isLoadingConfirm && (
                    <svg
                      className="w-3.5 h-3.5 animate-spin"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      />
                    </svg>
                  )}
                  <span>{confirmText}</span>
                </button>
              )}
            </div>
        )}
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
}
