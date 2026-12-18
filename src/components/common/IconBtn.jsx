
export default function IconBtn({
  text,
  onclick,
  children,
  disabled,
  outline = false,
  customClasses,
  type,
}) {
  return (
    <button
      disabled={disabled}
      onClick={onclick}
      className={`flex items-center gap-x-2 rounded-xl px-5 py-2 font-semibold transition-all duration-200
        ${
          outline
            ? "border border-[#F47721] bg-transparent text-[#F47721] hover:bg-[#F47721] hover:text-white"
            : "bg-[#F47721] text-white hover:bg-[#E56513]"
        }
        ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}
        ${customClasses || ""}
      `}
      type={type}
    >
      {children ? (
        <>
          <span>{text}</span>
          {children}
        </>
      ) : (
        text
      )}
    </button>
  );
}
