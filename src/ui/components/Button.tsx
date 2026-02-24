import React from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({ className = "", style, ...props }: Props) {
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center px-4 ${className}`}
      style={style}
    />
  );
}