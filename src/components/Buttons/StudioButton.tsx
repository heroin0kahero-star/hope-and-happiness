import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ReactNode } from 'react';

interface StudioButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'sunshine' | 'outline';
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  showArrow?: boolean;
  className?: string;
  cursorLabel?: string;
  disabled?: boolean;
}

const VARIANT_CLASSES: Record<NonNullable<StudioButtonProps['variant']>, string> = {
  primary:
    'bg-[#06243B] text-[#FFFDF6] hover:bg-[#123854] shadow-[0_10px_24px_-12px_rgba(6,36,59,0.55)]',
  secondary:
    'bg-[#FF806B] text-[#06243B] hover:bg-[#ff6f57] shadow-[0_10px_24px_-12px_rgba(255,128,107,0.6)]',
  sunshine:
    'bg-[#F8D94A] text-[#06243B] hover:bg-[#f2cf2d] shadow-[0_10px_24px_-12px_rgba(248,217,74,0.65)]',
  outline:
    'bg-[#FFFDF6]/90 text-[#06243B] border-2 border-[#06243B]/15 hover:border-[#06243B] hover:bg-[#FFFDF6]',
};

export function StudioButton({
  children,
  variant = 'primary',
  to,
  onClick,
  type = 'button',
  showArrow = false,
  className = '',
  cursorLabel,
  disabled = false,
}: StudioButtonProps) {
  const baseClasses = `group inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-full px-6 py-3 font-body text-sm font-bold tracking-[0.01em] whitespace-nowrap shrink-0 transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none ${VARIANT_CLASSES[variant]} ${className}`;

  const content = (
    <>
      <span>{children}</span>
      {showArrow && (
        <ArrowRight
          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
          aria-hidden="true"
        />
      )}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses} data-cursor={cursorLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={baseClasses}
      data-cursor={cursorLabel}
    >
      {content}
    </button>
  );
}
