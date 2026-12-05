const LoadingSpinner = ({ text }) => {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center gap-2 text-center">
      {text && (
        <p className="text-[16px] font-medium text-[#F97316]">
          {text}
        </p>
      )}
      <span className="loading loading-spinner loading-lg text-[#F97316]"></span>
    </div>
  );
};

export default LoadingSpinner;