
import { FaStar } from "react-icons/fa"
import { RiDeleteBin6Line } from "react-icons/ri"
import { FiShoppingCart } from "react-icons/fi"
import ReactStars from "react-rating-stars-component"
import { useDispatch, useSelector } from "react-redux"

import { removeFromCart } from "../../../../slices/cartSlice"

export default function RenderCartCourses() {
  const { cart } = useSelector((state) => state.cart)
  const dispatch = useDispatch()

  return (
    <div className="flex w-full flex-1 flex-col">
      {cart?.length > 0 ? (
        cart.map((course, indx) => {
          // RATING
          const ratings = course?.ratingAndReviews || []

          const averageRating =
            ratings.length > 0
              ? ratings.reduce(
                  (sum, review) => sum + Number(review.rating || 0),
                  0
                ) / ratings.length
              : 0

          // PRICE
          const price = Number(course?.price || 0)

          return (
            <div
              key={course._id}
              className={`
                flex w-full flex-col gap-5
                rounded-2xl border border-[#51463E]
                bg-[#352D27] p-3 sm:p-5
                transition-colors duration-200
                hover:border-[#F47721]/50
                sm:flex-row sm:items-start sm:justify-between
                ${indx !== 0 ? "mt-4" : ""}
              `}
            >
              {/* COURSE LEFT */}
              <div className="flex min-w-0 flex-1 flex-col gap-4 sm:flex-row">

                {/* Thumbnail */}
                <div className="w-full shrink-0 sm:w-[180px]">
                  <img
                    src={course?.thumbnail}
                    alt={course?.courseName || "Course"}
                    className="aspect-video w-full rounded-2xl border border-[#51463E] object-cover"
                  />
                </div>

                {/* Course Information */}
                <div className="flex min-w-0 flex-col">
                  <p className="line-clamp-2 text-base font-semibold text-[#FFF7F0] sm:text-lg">
                    {course?.courseName}
                  </p>

                  <p className="mt-1 text-sm text-[#B9A99C]">
                    {course?.category?.name || "Uncategorized"}
                  </p>

                  {/* Rating */}
                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <span className="font-semibold text-[#FF9A52]">
                      {averageRating > 0
                        ? averageRating.toFixed(1)
                        : "No rating"}
                    </span>

                    <ReactStars
                      count={5}
                      value={averageRating}
                      size={18}
                      edit={false}
                      isHalf={true}
                      activeColor="#F47721"
                      emptyColor="#756B63"
                      color="#756B63"
                      emptyIcon={<FaStar />}
                      fullIcon={<FaStar />}
                      halfIcon={<FaStar />}
                    />

                    <span className="text-xs text-[#B9A99C]">
                      {ratings.length}{" "}
                      {ratings.length === 1 ? "Rating" : "Ratings"}
                    </span>
                  </div>

                  <p className="mt-3 text-xs text-[#8F8176]">
                    Added to cart
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex w-full flex-row items-center justify-between gap-4 border-t border-[#51463E] pt-4 sm:w-auto sm:min-w-[125px] sm:flex-col sm:items-end sm:border-0 sm:pt-0">

                {/* Remove Button */}
                <button
                  type="button"
                  onClick={() =>
                    dispatch(removeFromCart(course._id))
                  }
                  className="flex items-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-3 py-2.5 text-sm font-semibold text-[#E8DCD2] transition-colors duration-200 hover:border-red-400/50 hover:bg-red-400/10 hover:text-red-400 sm:px-4"
                >
                  <RiDeleteBin6Line className="text-lg" />
                  <span>Remove</span>
                </button>

                {/* Price */}
                <div className="text-right">
                  <p className="text-xs text-[#B9A99C]">
                    Course Price
                  </p>

                  <p className="mt-1 text-xl font-bold text-[#FF9A52] sm:text-2xl">
                    ₹{price.toLocaleString("en-IN")}
                  </p>
                </div>
              </div>
            </div>
          )
        })
      ) : (
        /* EMPTY CART */
        <div className="flex min-h-[250px] flex-col items-center justify-center rounded-2xl border border-dashed border-[#51463E] bg-[#352D27] px-4 py-10 text-center">

          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F] text-2xl text-[#FF9A52]">
            <FiShoppingCart />
          </div>

          <h2 className="text-lg font-semibold text-[#FFF7F0]">
            Your cart is empty
          </h2>

          <p className="mt-1 text-sm text-[#B9A99C]">
            Add a course to get started.
          </p>
        </div>
      )}
    </div>
  )
}
