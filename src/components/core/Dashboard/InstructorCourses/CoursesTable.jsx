
import { useDispatch, useSelector } from "react-redux"
import { Table, Tbody, Td, Th, Thead, Tr } from "react-super-responsive-table"

import { setCourse, setEditCourse } from "../../../../slices/courseSlice"
import "react-super-responsive-table/dist/SuperResponsiveTableStyle.css"
import { useState } from "react"
import { FaCheck } from "react-icons/fa"
import { FiEdit2, FiClock } from "react-icons/fi"
import { RiDeleteBin6Line } from "react-icons/ri"
import { useNavigate } from "react-router-dom"

import { formatDate } from "../../../../services/formatDate"
import {
  deleteCourse,
  fetchInstructorCourses,
} from "../../../../services/operations/courseDetailsAPI"
import { COURSE_STATUS } from "../../../../utils/constants"
import ConfirmationModal from "../../../common/ConfirmationModal"

export default function CoursesTable({ courses, setCourses }) {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { token } = useSelector((state) => state.auth)
  const [loading, setLoading] = useState(false)
  const [confirmationModal, setConfirmationModal] = useState(null)
  const TRUNCATE_LENGTH = 30

  const handleCourseDelete = async (courseId) => {
    setLoading(true)
    await deleteCourse({ courseId: courseId }, token)
    const result = await fetchInstructorCourses(token)
    if (result) {
      setCourses(result)
    }
    setConfirmationModal(null)
    setLoading(false)
  }

  // console.log("All Course ", courses)

  return (
    <>
      <div className="w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#29231F] shadow-lg">
        <div className="h-1 w-full bg-[#F47721]" />

        <div className="w-full overflow-x-auto">
          <Table className="w-full">
            <Thead>
              <Tr className="flex min-w-[650px] gap-4 border-b border-[#51463E] bg-[#352D27] px-4 py-4 sm:gap-6 sm:px-6">
                <Th className="flex-1 text-left text-xs font-semibold uppercase tracking-wider text-[#FF9A52] sm:text-sm">
                  Courses
                </Th>
                <Th className="w-24 text-left text-xs font-semibold uppercase tracking-wider text-[#FF9A52] sm:w-28 sm:text-sm">
                  Duration
                </Th>
                <Th className="w-20 text-left text-xs font-semibold uppercase tracking-wider text-[#FF9A52] sm:w-24 sm:text-sm">
                  Price
                </Th>
                <Th className="w-20 text-left text-xs font-semibold uppercase tracking-wider text-[#FF9A52] sm:w-24 sm:text-sm">
                  Actions
                </Th>
              </Tr>
            </Thead>

            <Tbody>
              {courses?.length === 0 ? (
                <Tr>
                  <Td className="block px-4 py-12 text-center text-lg font-medium text-[#B9A99C] sm:text-xl">
                    No courses found
                  </Td>
                </Tr>
              ) : (
                courses?.map((course) => (
                  <Tr
                    key={course._id}
                    className="flex min-w-[650px] items-center gap-4 border-b border-[#51463E] px-4 py-5 transition-colors duration-200 last:border-b-0 hover:bg-[#352D27] sm:gap-6 sm:px-6 sm:py-6"
                  >
                    <Td className="flex min-w-0 flex-1 gap-3 sm:gap-4">
                      <img
                        src={course?.thumbnail}
                        alt={course?.courseName}
                        className="h-24 w-28 shrink-0 rounded-2xl border border-[#51463E] object-cover sm:h-32 sm:w-48"
                      />

                      <div className="flex min-w-0 flex-col justify-between gap-2">
                        <p className="line-clamp-2 text-sm font-semibold text-[#FFF7F0] sm:text-base">
                          {course.courseName}
                        </p>

                        <p className="line-clamp-2 text-xs leading-relaxed text-[#B9A99C] sm:text-sm">
                          {course.courseDescription.split(" ").length >
                          TRUNCATE_LENGTH
                            ? course.courseDescription
                                .split(" ")
                                .slice(0, TRUNCATE_LENGTH)
                                .join(" ") + "..."
                            : course.courseDescription}
                        </p>

                        <p className="text-[11px] text-[#C9BDB2] sm:text-xs">
                          Created: {formatDate(course.createdAt)}
                        </p>

                        {course.status === COURSE_STATUS.DRAFT ? (
                          <p className="flex w-fit items-center gap-2 text-xs font-medium text-[#FF9A52]">
                            <FiClock size={14} />
                            Drafted
                          </p>
                        ) : (
                          <p className="flex w-fit items-center gap-2 text-xs font-medium text-[#A7D7B5]">
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#A7D7B5] text-[#29231F]">
                              <FaCheck size={9} />
                            </span>
                            Published
                          </p>
                        )}
                      </div>
                    </Td>

                    <Td className="w-24 text-sm font-medium text-[#E8DCD2] sm:w-28">
                      {course?.totalDuration || "0s"}
                    </Td>

                    <Td className="w-20 text-sm font-semibold text-[#FF9A52] sm:w-24">
                      ₹{course.price}
                    </Td>

                    <Td className="flex w-20 items-center gap-2 sm:w-24 sm:gap-3">
                      <button
                        disabled={loading}
                        onClick={() => {
                          navigate(`/dashboard/edit-course/${course._id}`)
                        }}
                        title="Edit"
                        className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#29231F] text-[#B9A99C] transition-colors duration-200 hover:bg-[#F47721] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <FiEdit2 size={17} />
                      </button>

                      <button
                        disabled={loading}
                        onClick={() => {
                          setConfirmationModal({
                            text1: "Do you want to delete this course?",
                            text2:
                              "All the data related to this course will be deleted",
                            btn1Text: !loading ? "Delete" : "Loading...  ",
                            btn2Text: "Cancel",
                            btn1Handler: !loading
                              ? () => handleCourseDelete(course._id)
                              : () => {},
                            btn2Handler: !loading
                              ? () => setConfirmationModal(null)
                              : () => {},
                          })
                        }}
                        title="Delete"
                        className="flex h-9 w-9 items-center justify-center rounded-2xl bg-[#29231F] text-[#B9A99C] transition-colors duration-200 hover:bg-red-500/15 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        <RiDeleteBin6Line size={18} />
                      </button>
                    </Td>
                  </Tr>
                ))
              )}
            </Tbody>
          </Table>
        </div>
      </div>

      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} />
      )}
    </>
  )
}
