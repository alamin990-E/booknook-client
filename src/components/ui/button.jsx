const Button = (props) => {
  return (
    <button
      className={`rounded-[7px] font-semibold cursor-pointer transition-all ${
        props.outline
          ? "border border-slate-200 bg-transparent text-slate-500 hover:border-[#F97316] hover:bg-orange-50 hover:text-[#F97316] dark:border-white/15 dark:text-slate-300 dark:hover:bg-white/5 dark:hover:text-[#F97316]"
          : "bg-[#F97316] text-white hover:bg-[#EA580C]"
      } ${props.className || ""}`}
    >
      {props.children}
    </button>
  );
};

export default Button;