"use client";

import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className = "", variant = "primary", href, children, ...props }, ref) => {
    const baseStyles = `
      inline-flex items-center justify-center
      px-6 py-3 min-h-[48px]
      font-patrick text-lg
      border-[3px] border-border
      transition-all duration-200 ease-out
      cursor-pointer
      active:translate-x-[4px] active:translate-y-[4px]
    `;

    const variants = {
      primary: `
        bg-white text-fg
        shadow-hard
        hover:bg-accent hover:text-white hover:shadow-hardSm hover:translate-x-[2px] hover:translate-y-[2px]
        active:shadow-none
      `,
      secondary: `
        bg-muted text-fg
        shadow-hard
        hover:bg-blue hover:text-white hover:shadow-hardSm hover:translate-x-[2px] hover:translate-y-[2px]
        active:shadow-none
      `,
    };

    const combinedStyles = `${baseStyles} ${variants[variant]} ${className}`;

    if (href) {
      return (
        <a
          href={href}
          className={combinedStyles}
          style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }

    return (
      <button
        ref={ref}
        className={combinedStyles}
        style={{ borderRadius: "255px 15px 225px 15px / 15px 225px 15px 255px" }}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
