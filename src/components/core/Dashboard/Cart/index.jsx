
import { useSelector } from "react-redux"
import RenderCartCourses from "./RenderCartCourses"
import RenderTotalAmount from "./RenderTotalAmount"

export default function Cart() {
  const { total, totalItems } = useSelector((state) => state.cart)

  return (
    <div className="min-h-screen w-full bg-[#FFF7F0] px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto w-full max-w-[1200px]">

        {/* Heading */}
        <h1 className="mb-8 text-2xl font-bold text-[#29231F] sm:mb-10 sm:text-3xl">
          Cart
        </h1>

        {/* Cart Count */}
        <div className="border-b border-[#EEDFD2] pb-3">
          <p className="text-sm font-semibold text-[#756B63] sm:text-base">
            {totalItems} Courses in Cart
          </p>
        </div>

        {/* Cart Content */}
        {total > 0 ? (
          <div className="mt-6 flex flex-col-reverse items-start gap-6 lg:mt-8 lg:flex-row lg:gap-10">
            <div className="w-full min-w-0 flex-1">
              <RenderCartCourses />
            </div>

            <div className="w-full lg:sticky lg:top-6 lg:w-[350px] lg:shrink-0">
              <RenderTotalAmount />
            </div>
          </div>
        ) : (
          <div className="mt-10 flex min-h-[250px] w-full items-center justify-center rounded-2xl border border-[#EEDFD2] bg-white px-4 py-10 text-center sm:mt-14">
            <p className="text-xl font-semibold text-[#756B63] sm:text-2xl">
              Your cart is empty
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
