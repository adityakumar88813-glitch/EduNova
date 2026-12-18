
import { useEffect, useState } from "react"
import { BsChevronDown } from "react-icons/bs"
import { IoIosArrowBack } from "react-icons/io"
import { FiCheckCircle, FiPlayCircle, FiStar } from "react-icons/fi"
import { useSelector } from "react-redux"
import { useLocation, useNavigate, useParams } from "react-router-dom"

export default function VideoDetailsSidebar({ setReviewModal }) {
  const [activeStatus, setActiveStatus] = useState("")
  const [videoBarActive, setVideoBarActive] = useState("")

  const navigate = useNavigate()
  const location = useLocation()

  const { sectionId, subSectionId } = useParams()

  const {
    courseSectionData,
    courseEntireData,
    totalNoOfLectures,
    completedLectures,
  } = useSelector((state) => state.viewCourse)

  // SET ACTIVE SECTION & SUBSECTION
  useEffect(() => {
    if (!courseSectionData || courseSectionData.length === 0) {
      return
    }

    const currentSectionIndex = courseSectionData.findIndex(
      (data) => data._id === sectionId
    )

    if (currentSectionIndex === -1) {
      return
    }

    const currentSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.findIndex(
        (data) => data._id === subSectionId
      )

    const activeSubSectionId =
      courseSectionData[currentSectionIndex]?.subSection?.[
        currentSubSectionIndex
      ]?._id

    setActiveStatus(courseSectionData[currentSectionIndex]?._id)
    setVideoBarActive(activeSubSectionId || "")
  }, [
    courseSectionData,
    courseEntireData,
    sectionId,
    subSectionId,
    location.pathname,
  ])

  // CALCULATE PROGRESS
  const completedCount = completedLectures?.length || 0
  const totalLectures = totalNoOfLectures || 0

  const progress =
    totalLectures > 0
      ? Math.round((completedCount / totalLectures) * 100)
      : 0

  return (
    <aside className="flex h-[calc(100vh-3.5rem)] w-full min-w-0 max-w-[350px] flex-col border-r border-[#51463E] bg-[#29231F] shadow-xl">
      {/* HEADER */}
      <div className="border-b border-[#51463E] bg-[#352D27] px-4 py-5 sm:px-5">
        {/* Top Actions */}
        <div className="flex items-center justify-between gap-3">
          {/* Back Button */}
          <button
            type="button"
            onClick={() => {
              navigate("/dashboard/enrolled-courses")
            }}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F] text-[#E8DCD2] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52]"
            title="Back to enrolled courses"
          >
            <IoIosArrowBack size={22} />
          </button>

          {/* Review Button */}
          <button
            type="button"
            onClick={() => setReviewModal(true)}
            className="flex items-center gap-2 rounded-2xl border border-[#F47721]/40 bg-[#F47721]/10 px-3 py-2 text-xs font-semibold text-[#FF9A52] transition-colors duration-200 hover:bg-[#F47721]/20"
          >
            <FiStar />
            Add Review
          </button>
        </div>

        {/* Course Information */}
        <div className="mt-6">
          <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#FF9A52]">
            Course
          </p>

          <h2 className="line-clamp-2 text-lg font-bold leading-6 text-[#FFF7F0]">
            {courseEntireData?.courseName}
          </h2>

          {/* Progress */}
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between text-xs">
              <span className="text-[#B9A99C]">
                Course Progress
              </span>

              <span className="font-semibold text-[#FFF7F0]">
                {completedCount}/{totalLectures}
              </span>
            </div>

            {/* Progress Bar */}
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#51463E]">
              <div
                className="h-full rounded-full bg-[#F47721] transition-all duration-500"
                style={{
                  width: `${progress}%`,
                }}
              />
            </div>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-[11px] text-[#8F8176]">
                {progress}% completed
              </span>

              {progress === 100 && (
                <span className="flex items-center gap-1 text-[11px] font-semibold text-green-400">
                  <FiCheckCircle />
                  Completed
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* COURSE CONTENT */}
      <div className="min-h-0 flex-1 overflow-y-auto">
        {/* Content Header */}
        <div className="sticky top-0 z-10 border-b border-[#51463E] bg-[#29231F]/95 px-4 py-3 backdrop-blur sm:px-5">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#B9A99C]">
            Course Content
          </p>
        </div>

        {/* Sections */}
        <div className="pb-6">
          {courseSectionData?.map((course, index) => {
            const isActiveSection =
              activeStatus === course?._id

            const sectionCompleted =
              course?.subSection?.length > 0 &&
              course.subSection.every((topic) =>
                completedLectures?.includes(topic?._id)
              )

            return (
              <div
                key={course?._id || index}
                className="border-b border-[#51463E]/60"
              >
                {/* SECTION HEADER */}
                <button
                  type="button"
                  onClick={() => {
                    setActiveStatus(
                      isActiveSection ? "" : course?._id
                    )
                  }}
                  className={`flex w-full items-center justify-between gap-3 px-4 py-4 text-left transition-colors duration-200 sm:px-5 ${
                    isActiveSection
                      ? "bg-[#352D27]"
                      : "bg-[#29231F] hover:bg-[#352D27]"
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3">
                    {/* Section Number */}
                    <div
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl text-xs font-bold ${
                        sectionCompleted
                          ? "bg-green-400/10 text-green-400"
                          : isActiveSection
                          ? "bg-[#F47721]/15 text-[#FF9A52]"
                          : "bg-[#352D27] text-[#B9A99C]"
                      }`}
                    >
                      {sectionCompleted ? (
                        <FiCheckCircle />
                      ) : (
                        index + 1
                      )}
                    </div>

                    {/* Section Name */}
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-[#FFF7F0]">
                        {course?.sectionName}
                      </p>

                      <p className="mt-0.5 text-[10px] text-[#8F8176]">
                        {course?.subSection?.length || 0}{" "}
                        {course?.subSection?.length === 1
                          ? "lecture"
                          : "lectures"}
                      </p>
                    </div>
                  </div>

                  {/* Arrow */}
                  <span
                    className={`ml-3 shrink-0 transition-transform duration-300 ${
                      isActiveSection
                        ? "rotate-180 text-[#FF9A52]"
                        : "rotate-0 text-[#B9A99C]"
                    }`}
                  >
                    <BsChevronDown size={15} />
                  </span>
                </button>

                {/* SUBSECTIONS */}
                {isActiveSection && (
                  <div className="bg-[#29231F] px-3 pb-3">
                    {course?.subSection?.map((topic, i) => {
                      const isActive =
                        videoBarActive === topic?._id

                      const isCompleted =
                        completedLectures?.includes(topic?._id)

                      return (
                        <button
                          type="button"
                          key={topic?._id || i}
                          onClick={() => {
                            navigate(
                              `/view-course/${courseEntireData?._id}/section/${course?._id}/sub-section/${topic?._id}`
                            )

                            setVideoBarActive(topic?._id)
                          }}
                          className={`group flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-colors duration-200 ${
                            isActive
                              ? "bg-[#F47721] text-white shadow-md"
                              : "text-[#E8DCD2] hover:bg-[#352D27] hover:text-[#FFF7F0]"
                          }`}
                        >
                          {/* Status Icon */}
                          <div
                            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl ${
                              isActive
                                ? "bg-white/15"
                                : isCompleted
                                ? "bg-green-400/10"
                                : "bg-[#352D27]"
                            }`}
                          >
                            {isCompleted ? (
                              <FiCheckCircle
                                className={
                                  isActive
                                    ? "text-white"
                                    : "text-green-400"
                                }
                                size={15}
                              />
                            ) : (
                              <FiPlayCircle
                                className={
                                  isActive
                                    ? "text-white"
                                    : "text-[#B9A99C] group-hover:text-[#FF9A52]"
                                }
                                size={15}
                              />
                            )}
                          </div>

                          {/* Lecture Info */}
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-xs font-semibold">
                              {topic?.title}
                            </p>

                            <div className="mt-1 flex items-center gap-2">
                              <span
                                className={`text-[10px] ${
                                  isActive
                                    ? "text-white/80"
                                    : "text-[#8F8176]"
                                }`}
                              >
                                Lecture {i + 1}
                              </span>

                              {topic?.timeDuration && (
                                <>
                                  <span
                                    className={
                                      isActive
                                        ? "text-white/60"
                                        : "text-[#51463E]"
                                    }
                                  >
                                    •
                                  </span>

                                  <span
                                    className={`text-[10px] ${
                                      isActive
                                        ? "text-white/80"
                                        : "text-[#8F8176]"
                                    }`}
                                  >
                                    {topic.timeDuration}
                                  </span>
                                </>
                              )}
                            </div>
                          </div>

                          {/* Active Indicator */}
                          {isActive && (
                            <div className="h-2 w-2 shrink-0 rounded-full bg-white" />
                          )}
                        </button>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>

      {/* FOOTER */}
      <div className="border-t border-[#51463E] bg-[#352D27] px-4 py-3 sm:px-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-green-400" />

            <span className="text-[10px] font-medium text-[#B9A99C]">
              Learning Progress
            </span>
          </div>

          <span className="text-[10px] font-semibold text-[#FF9A52]">
            {progress}%
          </span>
        </div>
      </div>
    </aside>
  )
}
