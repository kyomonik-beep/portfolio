"use client";

import { HTMLAttributes, forwardRef, ReactNode } from "react";

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "yellow" | "featured";
  decoration?: "none" | "tape" | "tack";
  rotation?: number;
  hover?: boolean;
  children: ReactNode;
}

const Card = forwardRef<HTMLDivElement, CardProps>(
  (
    {
      className = "",
      variant = "default",
      decoration = "none",
      rotation = 0,
      hover = true,
      children,
      style,
      ...props
    },
    ref
  ) => {
    const baseStyles = `
      relative
      bg-white
      border-2 border-border
      p-6
      ${hover ? "card-hover" : ""}
    `;

    const variants = {
      default: "bg-white",
      yellow: "bg-yellow",
      featured: "bg-yellow",
    };

    const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

    return (
      <div
        ref={ref}
        className={combinedStyles}
        style={{
          borderRadius: "30px 5px 20px 5px / 5px 20px 5px 30px",
          transform: `rotate(${rotation}deg)`,
          boxShadow: "4px 4px 0px 0px #2d2d2d",
          ...style,
        }}
        {...props}
      >
        {decoration === "tape" && (
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-2 w-20 h-6 bg-gray-400/40 rounded-sm z-10" />
        )}
        {decoration === "tack" && (
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-accent rounded-full border-2 border-border z-10" style={{ boxShadow: "1px 1px 0 #2d2d2d" }} />
        )}
        {children}
      </div>
    );
  }
);

Card.displayName = "Card";

export default Card;
