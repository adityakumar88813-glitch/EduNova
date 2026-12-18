
import { useState } from "react"
import { AiFillCaretDown } from "react-icons/ai"
import { FaPlus } from "react-icons/fa"
import { MdEdit } from "react-icons/md"
import { RiDeleteBin6Line } from "react-icons/ri"
import { RxDropdownMenu } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"

import {
  deleteSection,
  deleteSubSection,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse } from "../../../../../slices/courseSlice"
import ConfirmationModal from "../../../../common/ConfirmationModal"
import SubSectionModal from "./SubSectionModal"

export default function NestedView({ handleChangeEditSectionName }) {
  const { course } = useSelector((state) => state.course)
  const { token } = useSelector((state) => state.auth)

  const dispatch = useDispatch()

  // States to keep track of modal modes [add, view, edit]
  const [addSubSection, setAddSubsection] = useState(null)
  const [viewSubSection, setViewSubSection] = useState(null)
  const [editSubSection, setEditSubSection] = useState(null)

  // Confirmation modal
  const [confirmationModal, setConfirmationModal] = useState(null)

  const handleDeleleSection = async (sectionId) => {
    const result = await deleteSection(
      {
        sectionId,
        courseId: course._id,
      },
      token
    )

    if (result) {
      dispatch(setCourse(result))
    }

    setConfirmationModal(null)
  }

  const handleDeleteSubSection = async (subSectionId, sectionId) => {
    const result = await deleteSubSection({
      subSectionId,
      sectionId,
      token,
    })

    if (result) {
      const updatedCourseContent = course.courseContent.map((section) =>
        section._id === sectionId ? result : section
      )

      const updatedCourse = {
        ...course,
        courseContent: updatedCourseContent,
      }

      dispatch(setCourse(updatedCourse))
    }

    setConfirmationModal(null)
  }

  return (
    <>
      <div
        className="space-y-4 rounded-2xl bg-[#29231F] p-3 sm:p-5"
        id="nestedViewContainer"
      >
        {course?.courseContent?.map((section) => (
          // Section Dropdown
          <details
            key={section._id}
            open
            className="overflow-hidden rounded-xl border border-[#51463E] bg-[#352D27]"
          >
            {/* Section Header */}
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-4 transition-colors duration-200 hover:bg-[#40362F] sm:px-5">
              <div className="flex min-w-0 items-center gap-3">
                <RxDropdownMenu className="shrink-0 text-xl text-[#F47721] sm:text-2xl" />

                <p className="break-words text-sm font-semibold text-[#FFF7F0] sm:text-base">
                  {section.sectionName}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:gap-3">
                <button
                  type="button"
                  aria-label="Edit section"
                  onClick={(e) => {
                    e.preventDefault()
                    handleChangeEditSectionName(
                      section._id,
                      section.sectionName
                    )
                  }}
                  className="rounded-lg p-2 text-[#B9A99C] transition-colors hover:bg-[#29231F] hover:text-[#FF9A52]"
                >
                  <MdEdit className="text-lg sm:text-xl" />
                </button>

                <button
                  type="button"
                  aria-label="Delete section"
                  onClick={(e) => {
                    e.preventDefault()
                    setConfirmationModal({
                      text1: "Delete this Section?",
                      text2:
                        "All the lectures in this section will be deleted",
                      btn1Text: "Delete",
                      btn2Text: "Cancel",
                      btn1Handler: () =>
                        handleDeleleSection(section._id),
                      btn2Handler: () => setConfirmationModal(null),
                    })
                  }}
                  className="rounded-lg p-2 text-[#B9A99C] transition-colors hover:bg-[#29231F] hover:text-red-400"
                >
                  <RiDeleteBin6Line className="text-lg sm:text-xl" />
                </button>

                <span className="hidden text-[#756458] sm:block">|</span>

                <AiFillCaretDown className="shrink-0 text-lg text-[#F47721] transition-transform duration-200 [details[open]_&]:rotate-180" />
              </div>
            </summary>

            {/* Section Content */}
            <div className="border-t border-[#51463E] px-3 pb-4 pt-2 sm:px-5">
              {section.subSection.map((data) => (
                <div
                  key={data?._id}
                  onClick={() => setViewSubSection(data)}
                  className="flex cursor-pointer items-center justify-between gap-3 border-b border-[#51463E] py-3 transition-colors duration-200 hover:bg-[#40362F]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <RxDropdownMenu className="shrink-0 text-xl text-[#B9A99C]" />

                    <p className="break-words text-sm font-medium text-[#E8DCD2]">
                      {data.title}
                    </p>
                  </div>

                  <div
                    onClick={(e) => e.stopPropagation()}
                    className="flex shrink-0 items-center gap-1 sm:gap-2"
                  >
                    <button
                      type="button"
                      aria-label="Edit lecture"
                      onClick={() =>
                        setEditSubSection({
                          ...data,
                          sectionId: section._id,
                        })
                      }
                      className="rounded-lg p-2 text-[#B9A99C] transition-colors hover:bg-[#29231F] hover:text-[#FF9A52]"
                    >
                      <MdEdit className="text-lg sm:text-xl" />
                    </button>

                    <button
                      type="button"
                      aria-label="Delete lecture"
                      onClick={() =>
                        setConfirmationModal({
                          text1: "Delete this Sub-Section?",
                          text2: "This lecture will be deleted",
                          btn1Text: "Delete",
                          btn2Text: "Cancel",
                          btn1Handler: () =>
                            handleDeleteSubSection(
                              data._id,
                              section._id
                            ),
                          btn2Handler: () =>
                            setConfirmationModal(null),
                        })
                      }
                      className="rounded-lg p-2 text-[#B9A99C] transition-colors hover:bg-[#29231F] hover:text-red-400"
                    >
                      <RiDeleteBin6Line className="text-lg sm:text-xl" />
                    </button>
                  </div>
                </div>
              ))}

              {/* Add New Lecture */}
              <button
                type="button"
                onClick={() => setAddSubsection(section._id)}
                className="mt-4 flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-[#FF9A52] transition-colors duration-200 hover:bg-[#29231F] hover:text-[#F47721]"
              >
                <FaPlus className="text-base" />
                <p>Add Lecture</p>
              </button>
            </div>
          </details>
        ))}
      </div>

      {/* Modal Display */}
      {addSubSection ? (
        <SubSectionModal
          modalData={addSubSection}
          setModalData={setAddSubsection}
          add={true}
        />
      ) : viewSubSection ? (
        <SubSectionModal
          modalData={viewSubSection}
          setModalData={setViewSubSection}
          view={true}
        />
      ) : editSubSection ? (
        <SubSectionModal
          modalData={editSubSection}
          setModalData={setEditSubSection}
          edit={true}
        />
      ) : (
        <></>
      )}

      {/* Confirmation Modal */}
      {confirmationModal ? (
        <ConfirmationModal modalData={confirmationModal} />
      ) : (
        <></>
      )}
    </>
  )
}
