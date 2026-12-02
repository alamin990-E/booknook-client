import Link from "next/link";

const Button = ({
  href,
  variant = "primary",
  type = "button",
  className = "",
  children,
  ...props
}) => {
  const variantClass =
    variant === "outline"
      ? "border border-slate-200 bg-transparent text-slate-600 hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:text-slate-200 dark:hover:bg-white/5 dark:hover:text-[#F97316]"
      : "border-none bg-[#F97316] text-white hover:bg-[#EA580C]!";

  const classes =
    `btn h-auto min-h-0 rounded-[8px] font-semibold shadow-none transition-all ${variantClass} ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;