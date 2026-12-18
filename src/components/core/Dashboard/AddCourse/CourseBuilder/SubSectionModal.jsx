
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { toast } from "react-hot-toast"
import { RxCross2 } from "react-icons/rx"
import { useDispatch, useSelector } from "react-redux"

import {
  createSubSection,
  updateSubSection,
} from "../../../../../services/operations/courseDetailsAPI"

import { setCourse } from "../../../../../slices/courseSlice"
import IconBtn from "../../../../common/IconBtn"
import Upload from "../Upload"

export default function SubSectionModal({
  modalData,
  setModalData,
  add = false,
  view = false,
  edit = false,
}) {
  console.log("SUBSECTION MODAL DATA =>", modalData)
  console.log("VIDEO URL =>", modalData?.videoUrl)
  console.log("VIEW =>", view)
  console.log("EDIT =>", edit)
  console.log("ADD =>", add)

  // FORM
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
    getValues,
  } = useForm({
    defaultValues: {
      lectureTitle: "",
      lectureDesc: "",
      lectureVideo: "",
    },
  })

  // REDUX
  const dispatch = useDispatch()

  const [loading, setLoading] = useState(false)

  const { token } = useSelector((state) => state.auth)
  const { course } = useSelector((state) => state.course)

  // INITIAL DATA FOR VIEW / EDIT
  useEffect(() => {
    if (view || edit) {
      setValue("lectureTitle", modalData?.title || "")
      setValue("lectureDesc", modalData?.description || "")
      setValue("lectureVideo", modalData?.videoUrl || "")
    }
  }, [view, edit, modalData, setValue])

  // GET ACTUAL VIDEO DURATION
  const getVideoDuration = (file) => {
    return new Promise((resolve, reject) => {
      if (!(file instanceof File)) {
        reject(new Error("Invalid video file"))
        return
      }

      const video = document.createElement("video")
      video.preload = "metadata"

      const objectUrl = URL.createObjectURL(file)

      video.onloadedmetadata = () => {
        const duration = Math.floor(video.duration)

        URL.revokeObjectURL(objectUrl)

        if (!duration || duration <= 0) {
          reject(new Error("Invalid video duration"))
          return
        }

        console.log("🎥 VIDEO DURATION:", duration, "seconds")
        resolve(duration)
      }

      video.onerror = () => {
        URL.revokeObjectURL(objectUrl)
        reject(new Error("Could not read video duration"))
      }

      video.src = objectUrl
    })
  }

  // CHECK WHETHER FORM IS UPDATED
  const isFormUpdated = () => {
    const currentValues = getValues()

    const titleChanged =
      currentValues.lectureTitle !== (modalData?.title || "")

    const descriptionChanged =
      currentValues.lectureDesc !== (modalData?.description || "")

    const videoChanged =
      currentValues.lectureVideo !== (modalData?.videoUrl || "")

    return titleChanged || descriptionChanged || videoChanged
  }

  // HANDLE EDIT SUBSECTION
  const handleEditSubsection = async () => {
    const currentValues = getValues()
    const formData = new FormData()

    formData.append("sectionId", modalData?.sectionId)
    formData.append("subSectionId", modalData?._id)

    if (currentValues.lectureTitle !== modalData?.title) {
      formData.append("title", currentValues.lectureTitle)
    }

    if (currentValues.lectureDesc !== modalData?.description) {
      formData.append("description", currentValues.lectureDesc)
    }

    if (currentValues.lectureVideo instanceof File) {
      try {
        console.log("🎬 NEW VIDEO SELECTED:", currentValues.lectureVideo.name)

        const duration = await getVideoDuration(currentValues.lectureVideo)

        console.log("⏱️ NEW VIDEO DURATION:", duration, "seconds")

        formData.append("timeDuration", duration.toString())
        formData.append("videoFile", currentValues.lectureVideo)
      } catch (error) {
        console.error("VIDEO DURATION ERROR:", error)
        toast.error("Could not read video duration")
        return
      }
    }

    setLoading(true)

    try {
      const result = await updateSubSection(formData, token)

      console.log("UPDATE SUBSECTION RESULT =>", result)

      if (result) {
        const updatedCourseContent = course?.courseContent?.map(
          (section) =>
            section._id === modalData?.sectionId ? result : section
        )

        const updatedCourse = {
          ...course,
          courseContent: updatedCourseContent,
        }

        console.log("UPDATED COURSE =>", updatedCourse)

        dispatch(setCourse(updatedCourse))
        toast.success("Lecture updated successfully")
        setModalData(null)
      }
    } catch (error) {
      console.error("UPDATE SUBSECTION ERROR:", error)
      toast.error("Failed to update lecture")
    } finally {
      setLoading(false)
    }
  }

  // FORM SUBMIT
  const onSubmit = async (data) => {
    if (view) {
      return
    }

    if (edit) {
      if (!isFormUpdated()) {
        toast.error("No changes made to the form")
        return
      }

      await handleEditSubsection()
      return
    }

    // CREATE NEW SUBSECTION
    if (!data.lectureVideo) {
      toast.error("Please upload a video")
      return
    }

    const formData = new FormData()

    formData.append("sectionId", modalData)
    formData.append("title", data.lectureTitle)
    formData.append("description", data.lectureDesc)

    // VIDEO DURATION
    try {
      const duration = await getVideoDuration(data.lectureVideo)

      console.log("⏱️ CREATE VIDEO DURATION:", duration, "seconds")

      formData.append("timeDuration", duration.toString())
    } catch (error) {
      console.error("VIDEO DURATION ERROR:", error)
      toast.error("Could not read video duration")
      return
    }

    // VIDEO FILE
    formData.append("videoFile", data.lectureVideo)

    // API CALL
    setLoading(true)

    try {
      const result = await createSubSection(formData, token)

      console.log("CREATE SUBSECTION RESULT =>", result)

      if (result) {
        const updatedCourseContent = course?.courseContent?.map(
          (section) => (section._id === modalData ? result : section)
        )

        const updatedCourse = {
          ...course,
          courseContent: updatedCourseContent,
        }

        console.log("UPDATED COURSE =>", updatedCourse)

        dispatch(setCourse(updatedCourse))
        toast.success("Lecture created successfully")
        setModalData(null)
      }
    } catch (error) {
      console.error("CREATE SUBSECTION ERROR:", error)
      toast.error("Failed to create lecture")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 z-[1000] !mt-0 flex min-h-screen w-screen items-center justify-center overflow-y-auto bg-black/70 p-3 backdrop-blur-sm sm:p-6">
      <div className="relative my-6 w-full max-w-[760px] overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-2xl shadow-black/40">

        {/* TOP ACCENT */}
        <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-transparent via-[#F47721] to-transparent" />

        {/* HEADER */}
        <div className="flex items-center justify-between gap-3 border-b border-[#51463E] bg-[#29231F] px-4 py-5 sm:px-7">

          <div className="min-w-0">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#F47721]/30 bg-[#F47721]/10">
                <span className="text-sm font-bold text-[#F47721]">
                  ▶
                </span>
              </div>

              <p className="text-lg font-semibold tracking-tight text-[#FFF7F0] sm:text-xl">
                {view && "Viewing"}
                {add && "Adding"}
                {edit && "Editing"} Lecture
              </p>
            </div>

            <p className="ml-12 mt-1.5 text-xs text-[#B9A99C]">
              {view
                ? "Watch and review your lecture"
                : edit
                ? "Update your lecture details"
                : "Add a new lecture to this section"}
            </p>
          </div>

          {/* CLOSE */}
          <button
            type="button"
            disabled={loading}
            onClick={() => !loading && setModalData(null)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#51463E] bg-[#352D27] text-[#B9A99C] transition-all duration-200 hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RxCross2 className="text-xl" />
          </button>
        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-7 px-4 py-6 sm:px-7 sm:py-8"
        >

          {/* VIDEO UPLOAD */}
          <div className="rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">

            <div className="mb-4">
              <p className="text-sm font-semibold text-[#FFF7F0]">
                Lecture Video

                {!view && (
                  <sup className="ml-1 text-[#F47721]">*</sup>
                )}
              </p>

              <p className="mt-1 text-xs text-[#B9A99C]">
                Upload the video students will watch in this lecture.
              </p>
            </div>

            <Upload
              name="lectureVideo"
              label="Lecture Video"
              register={register}
              setValue={setValue}
              errors={errors}
              video={true}
              viewData={view ? modalData?.videoUrl : null}
              editData={edit ? modalData?.videoUrl : null}
            />
          </div>

          {/* TITLE */}
          <div className="space-y-2">
            <label
              className="flex items-center gap-1 text-sm font-semibold text-[#E8DCD2]"
              htmlFor="lectureTitle"
            >
              Lecture Title

              {!view && (
                <sup className="text-[#F47721]">*</sup>
              )}
            </label>

            <input
              disabled={view || loading}
              id="lectureTitle"
              placeholder="Enter Lecture Title"
              {...register("lectureTitle", {
                required: "Lecture title is required",
              })}
              className="w-full rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm text-[#FFF7F0] outline-none transition-all duration-200 placeholder:text-[#8F8176] hover:border-[#756458] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15 disabled:cursor-not-allowed disabled:opacity-50"
            />

            {errors.lectureTitle && (
              <div className="flex items-center gap-2 px-1 text-xs text-red-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                <span>{errors.lectureTitle.message}</span>
              </div>
            )}
          </div>

          {/* DESCRIPTION */}
          <div className="space-y-2">
            <label
              className="flex items-center gap-1 text-sm font-semibold text-[#E8DCD2]"
              htmlFor="lectureDesc"
            >
              Lecture Description

              {!view && (
                <sup className="text-[#F47721]">*</sup>
              )}
            </label>

            <textarea
              disabled={view || loading}
              id="lectureDesc"
              placeholder="Enter Lecture Description"
              {...register("lectureDesc", {
                required: "Lecture description is required",
              })}
              className="min-h-[140px] w-full resize-none rounded-xl border border-[#51463E] bg-[#29231F] px-4 py-3.5 text-sm leading-6 text-[#FFF7F0] outline-none transition-all duration-200 placeholder:text-[#8F8176] hover:border-[#756458] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15 disabled:cursor-not-allowed disabled:opacity-50"
            />

            {errors.lectureDesc && (
              <div className="flex items-center gap-2 px-1 text-xs text-red-400">
                <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
                <span>{errors.lectureDesc.message}</span>
              </div>
            )}
          </div>

          {/* ACTION BUTTON */}
          {!view && (
            <div className="flex justify-end border-t border-[#51463E] pt-5">
              <IconBtn
                type="submit"
                disabled={loading}
                text={
                  loading
                    ? "Loading..."
                    : edit
                    ? "Save Changes"
                    : "Save"
                }
              />
            </div>
          )}

        </form>
      </div>
    </div>
  )
}
