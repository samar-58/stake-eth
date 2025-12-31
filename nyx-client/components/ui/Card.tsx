import React from "react";

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
}

export const Card = ({ children, className = "", ...props }: CardProps) => {
    return (
        <div
            className={`relative overflow-hidden rounded-2xl border border-white/10 bg-surface/80 backdrop-blur-md p-6 shadow-xl ${className}`}
            {...props}
        >
            {/* Optional: Subtle top highlight for extra glass feel */}
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

            {children}
        </div>
    );
};
