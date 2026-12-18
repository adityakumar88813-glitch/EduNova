
export default function Tab({ tabData, field, setField }) {
  return (
    <div
      style={{
        boxShadow: "inset 0px -1px 0px rgba(255, 255, 255, 0.08)",
      }}
      className="
        my-6 flex max-w-max gap-x-1
        rounded-full border border-[#51463E]
        bg-[#352D27] p-1
      "
    >
      {tabData.map((tab) => (
        <button
          key={tab.id}
          onClick={() => setField(tab.type)}
          className={`
            rounded-full px-5 py-2
            font-medium transition-all duration-200
            ${
              field === tab.type
                ? "bg-[#F47721] text-white shadow-md"
                : "bg-transparent text-[#C9BDB2] hover:bg-[#51463E] hover:text-[#FFF7F0]"
            }
          `}
        >
          {tab?.tabName}
        </button>
      ))}
    </div>
  );
}
