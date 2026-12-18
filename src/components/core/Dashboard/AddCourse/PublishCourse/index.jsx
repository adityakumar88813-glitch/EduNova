
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"
import { FiGlobe, FiLock } from "react-icons/fi"

import { editCourseDetails } from "../../../../../services/operations/courseDetailsAPI"
import { resetCourseState, setStep } from "../../../../../slices/courseSlice"
import { COURSE_STATUS } from "../../../../../utils/constants"
import IconBtn from "../../../../common/IconBtn"

export default function PublishCourse() {
  const { register, handleSubmit, setValue, getValues } = useForm()

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token } = useSelector((state) => state.auth)
  const { course } = useSelector((state) => state.course)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (course?.status === COURSE_STATUS.PUBLISHED) {
      setValue("public", true)
    }
  }, [])

  const goBack = () => {
    dispatch(setStep(2))
  }

  const goToCourses = () => {
    dispatch(resetCourseState())
    navigate("/dashboard/my-courses")
  }

  const handleCoursePublish = async () => {
    // check if form has been updated or not
    if (
      (course?.status === COURSE_STATUS.PUBLISHED &&
        getValues("public") === true) ||
      (course?.status === COURSE_STATUS.DRAFT && getValues("public") === false)
    ) {
      // form has not been updated
      // no need to make api call
      goToCourses()
      return
    }

    const formData = new FormData()
    formData.append("courseId", course._id)

    const courseStatus = getValues("public")
      ? COURSE_STATUS.PUBLISHED
      : COURSE_STATUS.DRAFT

    formData.append("status", courseStatus)

    setLoading(true)

    const result = await editCourseDetails(formData, token)

    if (result) {
      goToCourses()
    }

    setLoading(false)
  }

  const onSubmit = (data) => {
    // console.log(data)
    handleCoursePublish()
  }

  return (
    <div className="w-full rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-xl shadow-black/20 sm:p-7 lg:p-8">
      {/* Header */}
      <div className="border-b border-[#51463E] pb-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F47721]/10">
            <FiGlobe className="text-xl text-[#F47721]" />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#FFF7F0] sm:text-2xl">
              Publish Settings
            </h2>
            <p className="mt-1 text-xs text-[#B9A99C] sm:text-sm">
              Control the visibility of your course.
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Publishing Option */}
        <div className="my-6">
          <label
            htmlFor="public"
            className="flex cursor-pointer items-start gap-3 rounded-xl border border-[#51463E] bg-[#29231F] p-4 transition hover:border-[#F47721]/50 sm:p-5"
          >
            <input
              type="checkbox"
              id="public"
              {...register("public")}
              className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-[#51463E] bg-[#352D27] accent-[#F47721] focus:ring-2 focus:ring-[#F47721]/30"
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-semibold text-[#FFF7F0] sm:text-base">
                  Make this course public
                </span>

                <span className="rounded-full bg-[#F47721]/10 px-2.5 py-1 text-[10px] font-medium text-[#FF9A52]">
                  Publish
                </span>
              </div>

              <p className="mt-1 text-xs leading-5 text-[#B9A99C] sm:text-sm">
                Your course will be visible to students and available for enrollment.
              </p>
            </div>
          </label>
        </div>

        {/* Visibility Information */}
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#51463E] bg-[#29231F]/70 p-4">
          <FiLock className="mt-0.5 shrink-0 text-[#FF9A52]" />

          <p className="text-xs leading-5 text-[#B9A99C]">
            If you leave this option unchecked, your course will remain a draft
            and won't be publicly available.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col-reverse gap-3 border-t border-[#51463E] pt-6 sm:flex-row sm:justify-end">
          <button
            disabled={loading}
            type="button"
            onClick={goBack}
            className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-6 py-3 text-sm font-semibold text-[#E8DCD2] transition hover:border-[#F47721] hover:bg-[#3D332C] hover:text-[#FF9A52] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            Back
          </button>

          <div className="w-full sm:w-auto">
            <IconBtn
              disabled={loading}
              text={loading ? "Saving..." : "Save Changes"}
            />
          </div>
        </div>
      </form>
    </div>
  )
}
