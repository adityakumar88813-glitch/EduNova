
import { FiShield, FiShoppingBag, FiArrowRight } from "react-icons/fi"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { buyCourse } from "../../../../services/operations/studentFeaturesAPI"
import IconBtn from "../../../common/IconBtn"

export default function RenderTotalAmount() {
  const { total, cart } = useSelector((state) => state.cart)
  const { token } = useSelector((state) => state.auth)
  const { user } = useSelector((state) => state.profile)

  const navigate = useNavigate()
  const dispatch = useDispatch()

  const handleBuyCourse = () => {
    if (!cart || cart.length === 0) return

    const courses = cart.map((course) => course._id)

    buyCourse(
      token,
      courses,
      user,
      navigate,
      dispatch
    )
  }

  return (
    <div className="w-full min-w-0 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_12px_35px_rgba(41,35,31,0.15)] sm:min-w-[320px]">

      {/* Top Accent */}
      <div className="h-1 w-full bg-[#F47721]" />

      <div className="p-4 sm:p-6">

        {/* Header */}
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#F47721]/20 bg-[#F47721]/10 text-[#FF9A52]">
            <FiShoppingBag className="text-xl" />
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A99C]">
              Order Summary
            </p>

            <p className="mt-1 text-sm text-[#E8DCD2]">
              {cart?.length || 0}{" "}
              {cart?.length === 1 ? "course" : "courses"}
            </p>
          </div>
        </div>

        {/* Price */}
        <div className="rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm text-[#B9A99C]">
              Total Amount
            </span>

            <span className="text-xs font-medium text-green-400">
              Secure checkout
            </span>
          </div>

          <div className="mt-3 flex items-end gap-2">
            <span className="text-lg font-medium text-[#B9A99C]">
              ₹
            </span>

            <span className="break-all text-3xl font-bold tracking-tight text-[#FF9A52] sm:text-4xl">
              {Number(total || 0).toLocaleString("en-IN")}
            </span>
          </div>
        </div>

        {/* Buy Button */}
        <div className="mt-5">
          <IconBtn
            text="Buy Now"
            onclick={handleBuyCourse}
            customClasses="w-full justify-center gap-2 rounded-2xl py-3 text-base font-semibold shadow-md transition-colors duration-200"
          />
        </div>

        {/* Security */}
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[#51463E] bg-[#29231F] p-3">
          <FiShield className="mt-0.5 shrink-0 text-green-400" />

          <div>
            <p className="text-xs font-semibold text-[#FFF7F0]">
              Secure Payment
            </p>

            <p className="mt-1 text-[11px] leading-5 text-[#B9A99C]">
              Your payment information is protected and securely processed.
            </p>
          </div>
        </div>

        {/* Small Info */}
        <div className="mt-5 flex items-center justify-center gap-2 text-center text-[11px] text-[#B9A99C]">
          <FiArrowRight className="shrink-0 text-[#F47721]" />
          <span>Complete your purchase to start learning</span>
        </div>

      </div>
    </div>
  )
}
