
export default function ConfirmationModal({ modalData }) {
  return (
    <div className="fixed inset-0 z-[1000] grid place-items-center bg-black/50 px-4 backdrop-blur-sm">
      <div className="w-[90%] max-w-[450px] rounded-2xl border border-[#EEDFD2] bg-[#FFF7F0] p-6 shadow-2xl">
        <h2 className="text-xl font-bold text-[#29231F]">
          {modalData?.text1}
        </h2>

        <p className="mt-3 leading-7 text-[#756B63]">
          {modalData?.text2}
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <button
            onClick={modalData?.btn1Handler}
            className="rounded-xl bg-[#F47721] px-5 py-2.5 font-semibold text-white transition duration-200 hover:bg-[#E56513] focus:outline-none focus:ring-2 focus:ring-orange-300 focus:ring-offset-2"
          >
            {modalData?.btn1Text}
          </button>

          <button
            onClick={modalData?.btn2Handler}
            className="rounded-xl border border-[#E8D8CB] bg-white px-5 py-2.5 font-semibold text-[#29231F] transition duration-200 hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-200 focus:ring-offset-2"
          >
            {modalData?.btn2Text}
          </button>
        </div>
      </div>
    </div>
  );
}
