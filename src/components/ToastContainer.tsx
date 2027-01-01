import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';

export function ToastContainer() {
  const { toasts, dismissToast } = useShop();

  return (
    <div
      aria-live="polite"
      aria-atomic="true"
      className="pointer-events-none fixed right-4 bottom-4 z-50 flex w-full max-w-sm flex-col gap-2 sm:right-6 sm:bottom-6"
    >
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="pointer-events-auto flex items-center gap-3 border border-[#E8E2D8] bg-[#173C35] px-4 py-3 text-sm text-[#F8F5EF] shadow-[0_12px_28px_-10px_rgba(23,60,53,0.45)]"
          >
            {toast.type === 'success' ? (
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
            ) : (
              <Info className="h-4 w-4 shrink-0 text-[#C5A46D]" strokeWidth={1.8} />
            )}
            <p className="flex-1 text-xs leading-snug sm:text-[13px]">{toast.message}</p>
            {toast.actionLabel && toast.actionTo && (
              <Link
                to={toast.actionTo}
                onClick={() => dismissToast(toast.id)}
                className="shrink-0 border-b border-[#C5A46D] text-xs font-medium whitespace-nowrap text-[#C5A46D] hover:text-[#F8F5EF]"
              >
                {toast.actionLabel}
              </Link>
            )}
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="shrink-0 text-[#F8F5EF]/60 hover:text-[#F8F5EF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
