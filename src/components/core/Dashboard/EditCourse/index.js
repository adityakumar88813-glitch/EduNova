
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useParams } from "react-router-dom"

import {
  fetchCourseDetails,
  getFullDetailsOfCourse,
} from "../../../../services/operations/courseDetailsAPI"
import { setCourse, setEditCourse } from "../../../../slices/courseSlice"
import RenderSteps from "../AddCourse/RenderSteps"

export default function EditCourse() {
  const dispatch = useDispatch()
  const { courseId } = useParams()
  const { course } = useSelector((state) => state.course)
  const [loading, setLoading] = useState(false)
  const { token } = useSelector((state) => state.auth)

  useEffect(() => {
    (async () => {
      setLoading(true)
      const result = await getFullDetailsOfCourse(courseId, token)
      if (result?.courseDetails) {
        dispatch(setEditCourse(true))
        dispatch(setCourse(result?.courseDetails))
      }
      setLoading(false)
    })()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (loading) {
    return (
      <div className="grid min-h-[300px] flex-1 place-items-center bg-[#FFF7F0]">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen w-full bg-[#FFF7F0] px-3 py-6 sm:px-6 sm:py-8 lg:px-8">
      <div className="mx-auto w-full max-w-[1000px]">

        {/* Header */}
        <div className="mb-7 rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm sm:p-7">
          <div className="flex items-center gap-4">
            <div className="h-12 w-1.5 shrink-0 rounded-full bg-[#F47721]" />

            <div>
              <h1 className="text-2xl font-bold text-[#29231F] sm:text-3xl">
                Edit Course
              </h1>

              <p className="mt-2 text-sm text-[#756B63]">
                Update your course details, content and publishing settings.
              </p>
            </div>
          </div>
        </div>

        {/* Course Editor */}
        <div className="mx-auto w-full max-w-[700px]">
          {course ? (
            <div className="overflow-hidden rounded-2xl border border-[#51463E] bg-[#29231F] shadow-[0_12px_35px_rgba(41,35,31,0.12)]">
              <div className="h-1 w-full bg-[#F47721]" />

              <div className="p-2 sm:p-5 lg:p-7">
                <RenderSteps />
              </div>
            </div>
          ) : (
            <div className="mt-8 flex min-h-[220px] items-center justify-center rounded-2xl border border-[#EEDFD2] bg-white px-4 py-10 text-center">
              <p className="text-xl font-semibold text-[#756B63] sm:text-2xl">
                Course not found
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
