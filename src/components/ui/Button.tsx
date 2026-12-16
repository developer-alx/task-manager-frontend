import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  /** Associa o botão a um formulário pelo id (atributo HTML form) */
  form?: string;
}

const variants = {
  primary: "group inline-flex items-center justify-center rounded-full font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 bg-slate-900 text-white hover:bg-slate-700 hover:text-slate-100 active:bg-slate-800 active:text-slate-300 focus-visible:outline-slate-900 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
  secondary: "group inline-flex ring-1 items-center justify-center rounded-full ring-slate-200 text-slate-700 hover:text-slate-900 hover:ring-slate-300 active:bg-slate-100 active:text-slate-600 focus-visible:outline-blue-600 focus-visible:ring-slate-300 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
  outline: "border-2 border-blue-600 text-blue-600 hover:bg-blue-50 focus-visible:ring-blue-500 disabled:cursor-not-allowed disabled:opacity-50 transition-all",
};

const sizes = {
  sm: "px-3 py-1.5 text-xs",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-3 text-base",
  xl: "px-6 py-2 text-lg",
};

function Button({
  children,
  href,
  onClick,
  type = "button",
  disabled = false,
  variant = "primary",
  size = "xl",
  className = "",
  form,
}: ButtonProps) {
  const combinedClassName = `${variants[variant]} ${sizes[size]} ${className}`;

  // Se tiver href, renderiza como Link (navegação)
  if (href) {
    // Se for URL externa, usa <a> tag
    const isExternal = href.startsWith('http://') || href.startsWith('https://');

    if (isExternal) {
      return (
        <a
          href={href}
          className={combinedClassName}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }

    // URLs internas usam Next.js Link
    return (
      <Link href={href} className={combinedClassName}>
        {children}
      </Link>
    );
  }

  // Caso contrário, renderiza como button (ação)
  return (
    <button
      type={type}
      form={form}
      onClick={onClick}
      disabled={disabled}
      className={combinedClassName}
    >
      {children}
    </button>
  );
}

export default Button
export { Button }
