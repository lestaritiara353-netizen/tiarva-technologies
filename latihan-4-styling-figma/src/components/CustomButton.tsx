
import type { ButtonHTMLAttributes } from "react";

type CustomButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary";
};

function CustomButton({
  variant = "primary",
  children,
  className = "",
  ...props
}: CustomButtonProps) {
  const variants = {
    primary: "bg-[#2563EB] text-white hover:bg-blue-700",
    secondary:
      "border border-[#E2E8F0] bg-white text-[#0F172A] hover:bg-gray-50",
  };

  return (
    <button
      className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

export default CustomButton;
