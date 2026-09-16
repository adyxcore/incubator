import React from 'react';
import { CheckCircle2, AlertCircle, Info, Sparkles, X } from 'lucide-react';
import useStore from '../store/useStore';

export default function Toast() {
  const { toasts, removeToast } = useStore();

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success' || toast.type === 'emerald';
        const isError = toast.type === 'error' || toast.type === 'rose';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-xl shadow-lg border transition-all animate-fade-in bg-white ${
              isSuccess
                ? 'border-green-200 shadow-green-100'
                : isError
                ? 'border-red-200 shadow-red-100'
                : 'border-[#F2A93B]/30 shadow-[#F2A93B]/10'
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="mt-0.5 shrink-0">
                {isSuccess ? (
                  <CheckCircle2 size={18} className="text-[#2F7D5C]" />
                ) : isError ? (
                  <AlertCircle size={18} className="text-red-500" />
                ) : (
                  <Sparkles size={18} className="text-[#F2A93B]" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-[#14213D] tracking-tight">
                  {toast.title}
                </h4>
                {toast.description && (
                  <p className="text-[11px] text-[#14213D]/60 mt-0.5 leading-relaxed break-words">
                    {toast.description}
                  </p>
                )}
              </div>
              <button
                onClick={() => removeToast(toast.id)}
                className="text-[#14213D]/40 hover:text-[#14213D] p-1 rounded-md transition"
              >
                <X size={14} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}
