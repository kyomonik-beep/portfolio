"use client";

import { HTMLAttributes, forwardRef, ReactNode } from "react";

interface SectionTagProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  rotation?: number;
}

const SectionTag = forwardRef<HTMLSpanElement, SectionTagProps>(
  ({ className = "", rotation = -2, children, style, ...props }, ref) => {
    return (
      <span
        ref={ref}
        className={`
          inline-block
          px-4 py-1
          bg-yellow
          border-2 border-border
          font-kalam text-sm
          ${className}
        `}
        style={{
          borderRadius: "8px 2px 6px 2px / 2px 6px 2px 8px",
          transform: `rotate(${rotation}deg)`,
          boxShadow: "2px 2px 0px 0px #2d2d2d",
          ...style,
        }}
        {...props}
      >
        {children}
      </span>
    );
  }
);

SectionTag.displayName = "SectionTag";

export default SectionTag;
