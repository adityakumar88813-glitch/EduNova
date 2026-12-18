
import { useEffect, useRef, useState } from "react"
import { AiOutlineDown } from "react-icons/ai"

import CourseSubSectionAccordion from "./CourseSubSectionAccordion"

export default function CourseAccordionBar({ course, isActive, handleActive }) {
  const contentEl = useRef(null)

  // Accordion state
  const [active, setActive] = useState(false)

  useEffect(() => {
    setActive(isActive?.includes(course._id))
  }, [isActive, course._id])

  const [sectionHeight, setSectionHeight] = useState(0)

  useEffect(() => {
    setSectionHeight(active ? contentEl.current.scrollHeight : 0)
  }, [active])

  return (
    <div className="mb-3 overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] text-[#FFF7F0] last:mb-0">
      <div>
        <div
          className="flex cursor-pointer items-center justify-between gap-4 px-4 py-5 transition-colors duration-200 hover:bg-[#40362F] sm:px-6 sm:py-6"
          onClick={() => {
            handleActive(course._id)
          }}
        >
          <div className="flex min-w-0 items-center gap-3">
            <i
              className={`shrink-0 text-[#F47721] transition-transform duration-300 ${
                isActive.includes(course._id) ? "rotate-180" : "rotate-0"
              }`}
            >
              <AiOutlineDown size={18} />
            </i>

            <p className="break-words text-sm font-semibold text-[#FFF7F0] sm:text-base">
              {course?.sectionName}
            </p>
          </div>

          <div className="shrink-0">
            <span className="rounded-lg bg-[#29231F] px-3 py-1.5 text-xs font-medium text-[#FF9A52] sm:text-sm">
              {`${course.subSection.length || 0} lecture(s)`}
            </span>
          </div>
        </div>
      </div>

      <div
        ref={contentEl}
        className="relative h-0 overflow-hidden bg-[#29231F] transition-[height] duration-[0.35s] ease-[ease]"
        style={{
          height: sectionHeight,
        }}
      >
        <div className="flex flex-col gap-2 border-t border-[#51463E] px-4 py-5 font-semibold text-[#E8DCD2] sm:px-6 sm:py-6">
          {course?.subSection?.map((subSec, i) => {
            return <CourseSubSectionAccordion subSec={subSec} key={i} />
          })}
        </div>
      </div>
    </div>
  )
}
