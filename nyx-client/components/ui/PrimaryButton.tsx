import React from "react";

interface PrimaryButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    children: React.ReactNode;
    isLoading?: boolean;
}

export const PrimaryButton = ({
    children,
    className = "",
    isLoading = false,
    disabled,
    ...props
}: PrimaryButtonProps) => {
    return (
        <button
            disabled={disabled || isLoading}
            className={`
        relative overflow-hidden rounded-xl bg-gradient-to-r from-brand-start to-brand-end 
        px-6 py-3 font-semibold text-white shadow-[0_0_15px_-3px_var(--color-brand-start)] 
        transition-all duration-300
        hover:scale-[1.02] hover:shadow-[0_0_25px_-5px_var(--color-brand-start)]
        disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-none
        active:scale-[0.98]
        ${className}
      `}
            {...props}
        >
            <span className="relative z-10 flex items-center justify-center gap-2">
                {isLoading && (
                    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24">
                        <circle
                            className="opacity-25"
                            cx="12"
                            cy="12"
                            r="10"
                            stroke="currentColor"
                            strokeWidth="4"
                            fill="none"
                        />
                        <path
                            className="opacity-75"
                            fill="currentColor"
                            d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        />
                    </svg>
                )}
                {children}
            </span>

            {/* Shine effect overlay */}
            <div className="absolute inset-0 -translate-x-[100%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shine" />
        </button>
    );
};
