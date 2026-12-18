
import { useEffect } from "react"
import { useParams } from "react-router-dom"
import { useForm } from "react-hook-form"
import { RxCross2 } from "react-icons/rx"
import { FiStar, FiSend } from "react-icons/fi"
import {
  TiStarFullOutline,
  TiStarOutline,
} from "react-icons/ti"
import { useSelector } from "react-redux"

import { createRating } from "../../../services/operations/courseDetailsAPI"
import IconBtn from "../../common/IconBtn"

export default function CourseReviewModal({ setReviewModal }) {
  const { courseId } = useParams()

  const { user } = useSelector((state) => state.profile)
  const { token } = useSelector((state) => state.auth)

  const { courseEntireData } = useSelector(
    (state) => state.viewCourse
  )

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues: {
      courseExperience: "",
      courseRating: 0,
    },
  })

  const courseRating = watch("courseRating")

  // INITIAL VALUE
  useEffect(() => {
    setValue("courseExperience", "")
    setValue("courseRating", 0)
  }, [setValue])

  // RATING CHANGE
  const ratingChanged = (newRating) => {
    setValue("courseRating", newRating, {
      shouldValidate: true,
      shouldDirty: true,
    })
  }

  // SUBMIT REVIEW
  const onSubmit = async (data) => {
    const finalCourseId = courseId || courseEntireData?._id

    console.log("COURSE ID =>", finalCourseId)

    if (!finalCourseId) {
      console.error("Course ID not found")
      return
    }

    try {
      await createRating(
        {
          courseId: finalCourseId,
          rating: Number(data.courseRating),
          review: data.courseExperience,
        },
        token
      )

      setReviewModal(false)
    } catch (error) {
      console.error("CREATE REVIEW ERROR:", error)
    }
  }

  // STAR LABEL
  const getRatingText = () => {
    switch (courseRating) {
      case 1:
        return "Poor"
      case 2:
        return "Below Average"
      case 3:
        return "Good"
      case 4:
        return "Very Good"
      case 5:
        return "Excellent!"
      default:
        return "Select your rating"
    }
  }

  return (
    <div
      className="fixed inset-0 z-[1000] flex min-h-screen items-center justify-center overflow-y-auto bg-black/70 px-3 py-5 backdrop-blur-sm sm:px-5 sm:py-8"
      onClick={() => setReviewModal(false)}
    >
      {/* Modal */}
      <div
        className="relative my-auto w-full max-w-[580px] overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-[0_25px_100px_rgba(0,0,0,0.6)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Accent */}
        <div className="h-1 w-full bg-[#F47721]" />

        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#51463E] px-5 py-5 sm:px-7">
          <div>
            <div className="flex items-center gap-2">
              <FiStar className="text-[#FF9A52]" />

              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF9A52]">
                Course Feedback
              </p>
            </div>

            <h2 className="mt-1 text-xl font-bold text-[#FFF7F0]">
              Add Review
            </h2>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={() => setReviewModal(false)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F] text-[#B9A99C] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52]"
            aria-label="Close review modal"
          >
            <RxCross2 className="text-xl" />
          </button>
        </div>

        {/* Body */}
        <div className="px-5 py-6 sm:px-7 sm:py-7">
          {/* User Profile */}
          <div className="flex min-w-0 items-center gap-4 rounded-2xl border border-[#51463E] bg-[#29231F] p-4">
            <img
              src={user?.image}
              alt={`${user?.firstName || "User"} profile`}
              className="h-12 w-12 shrink-0 rounded-full border-2 border-[#F47721] object-cover"
            />

            <div className="min-w-0">
              <p className="truncate font-semibold text-[#FFF7F0]">
                {user?.firstName} {user?.lastName}
              </p>

              <p className="mt-0.5 text-xs text-[#B9A99C]">
                Your review will be posted publicly
              </p>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-7"
          >
            {/* Rating */}
            <div className="rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">
              <div className="flex items-center gap-2">
                <FiStar className="text-[#FF9A52]" />

                <p className="text-sm font-semibold text-[#FFF7F0]">
                  How would you rate this course?
                </p>
              </div>

              {/* Stars */}
              <div className="mt-5 flex flex-col items-center">
                <div className="flex items-center gap-1 sm:gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => ratingChanged(star)}
                      className="rounded-2xl p-1 transition-transform duration-200 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-[#F47721]/50"
                      aria-label={`Rate ${star} out of 5`}
                    >
                      {courseRating >= star ? (
                        <TiStarFullOutline
                          size={34}
                          className="text-[#F47721] drop-shadow-[0_0_8px_rgba(244,119,33,0.3)] sm:text-[38px]"
                        />
                      ) : (
                        <TiStarOutline
                          size={34}
                          className="text-[#756B63] transition-colors duration-200 hover:text-[#FF9A52] sm:text-[38px]"
                        />
                      )}
                    </button>
                  ))}
                </div>

                {/* Rating Text */}
                <div className="mt-3 text-center">
                  <p
                    className={`text-sm font-semibold ${
                      courseRating
                        ? "text-[#FF9A52]"
                        : "text-[#B9A99C]"
                    }`}
                  >
                    {getRatingText()}
                  </p>

                  <p className="mt-1 text-xs text-[#8F8176]">
                    {courseRating
                      ? `${courseRating} out of 5 stars`
                      : "Click a star to rate this course"}
                  </p>
                </div>
              </div>

              {/* Hidden Rating Field */}
              <input
                type="hidden"
                {...register("courseRating", {
                  validate: (value) =>
                    Number(value) > 0 ||
                    "Please select a rating",
                })}
              />

              {/* Rating Error */}
              {errors.courseRating && (
                <p className="mt-3 text-center text-xs text-red-300">
                  {errors.courseRating.message}
                </p>
              )}
            </div>

            {/* Experience */}
            <div className="mt-5">
              <label
                htmlFor="courseExperience"
                className="mb-2 block text-sm font-semibold text-[#FFF7F0]"
              >
                Share your experience
                <sup className="ml-1 text-[#FF9A52]">*</sup>
              </label>

              <textarea
                id="courseExperience"
                placeholder="What did you like about this course? What could be improved?"
                {...register("courseExperience", {
                  required: "Please add your experience",
                  minLength: {
                    value: 5,
                    message:
                      "Review must contain at least 5 characters",
                  },
                })}
                className="min-h-[140px] w-full resize-none rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm leading-6 text-[#FFF7F0] outline-none placeholder:text-[#8F8176] transition-colors duration-200 focus:border-[#F47721] focus:ring-1 focus:ring-[#F47721]/30"
              />

              {/* Character Hint */}
              <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs text-[#8F8176]">
                  Minimum 5 characters
                </p>

                {errors.courseExperience && (
                  <p className="text-xs text-red-300">
                    {errors.courseExperience.message}
                  </p>
                )}
              </div>
            </div>

            {/* Buttons */}
            <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              {/* Cancel */}
              <button
                type="button"
                onClick={() => setReviewModal(false)}
                className="flex items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F] px-5 py-3 text-sm font-semibold text-[#E8DCD2] transition-colors duration-200 hover:border-[#756B63] hover:bg-[#40372F]"
              >
                Cancel
              </button>

              {/* Save */}
              <IconBtn
                type="submit"
                disabled={isSubmitting}
                text={
                  isSubmitting
                    ? "Saving..."
                    : "Save Review"
                }
                customClasses="flex items-center justify-center gap-2 rounded-2xl px-6 py-3 text-sm font-semibold"
              />
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[#51463E] bg-[#29231F] px-4 py-3 text-center text-[10px] text-[#8F8176] sm:px-6">
          <FiSend className="shrink-0 text-[#FF9A52]" />

          <span>
            Your feedback helps other students choose better courses
          </span>
        </div>
      </div>
    </div>
  )
}
