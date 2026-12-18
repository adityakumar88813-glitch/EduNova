
import React, { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useLocation, useNavigate, useParams } from "react-router-dom"
import { FiClock } from "react-icons/fi"

import {
  markLectureAsComplete,
} from "../../../services/operations/courseDetailsAPI"

import {
  updateCompletedLectures,
} from "../../../slices/viewCourseSlice"

import IconBtn from "../../common/IconBtn"

const VideoDetails = () => {
  const { courseId, sectionId, subSectionId } = useParams()

  const navigate = useNavigate()
  const dispatch = useDispatch()
  const location = useLocation()

  const { token } = useSelector((state) => state.auth)

  const {
    courseSectionData,
    completedLectures,
  } = useSelector((state) => state.viewCourse)

  const [videoData, setVideoData] = useState(null)
  const [videoEnded, setVideoEnded] = useState(false)
  const [loading, setLoading] = useState(false)

  // FIND CURRENT VIDEO
  useEffect(() => {
    if (
      !courseSectionData ||
      courseSectionData.length === 0
    ) {
      return
    }

    const currentSection = courseSectionData.find(
      (section) => section._id === sectionId
    )

    if (!currentSection) {
      console.log("Section not found:", sectionId)
      return
    }

    const currentVideo =
      currentSection.subSection?.find(
        (subSection) => subSection._id === subSectionId
      )

    if (!currentVideo) {
      console.log("SubSection not found:", subSectionId)
      return
    }

    // DEBUG
    console.log("========== CURRENT VIDEO ==========")
    console.log("Title:", currentVideo.title)
    console.log("Video URL:", currentVideo.videoUrl)
    console.log("Duration:", currentVideo.timeDuration)
    console.log("===================================")

    setVideoData(currentVideo)
    setVideoEnded(false)
  }, [
    courseSectionData,
    sectionId,
    subSectionId,
    location.pathname,
  ])

  // FIRST VIDEO
  const isFirstVideo = () => {
    if (
      !courseSectionData ||
      courseSectionData.length === 0
    ) {
      return false
    }

    const currentSectionIndex =
      courseSectionData.findIndex(
        (data) => data._id === sectionId
      )

    if (currentSectionIndex === -1) {
      return false
    }

    const currentSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.findIndex(
        (data) => data._id === subSectionId
      )

    return (
      currentSectionIndex === 0 &&
      currentSubSectionIndex === 0
    )
  }

  // LAST VIDEO
  const isLastVideo = () => {
    if (
      !courseSectionData ||
      courseSectionData.length === 0
    ) {
      return false
    }

    const currentSectionIndex =
      courseSectionData.findIndex(
        (data) => data._id === sectionId
      )

    if (currentSectionIndex === -1) {
      return false
    }

    const currentSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.findIndex(
        (data) => data._id === subSectionId
      )

    const lastSectionIndex =
      courseSectionData.length - 1

    const lastSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.length - 1

    return (
      currentSectionIndex === lastSectionIndex &&
      currentSubSectionIndex === lastSubSectionIndex
    )
  }

  // NEXT VIDEO
  const goToNextVideo = () => {
    if (
      !courseSectionData ||
      courseSectionData.length === 0
    ) {
      return
    }

    const currentSectionIndex =
      courseSectionData.findIndex(
        (data) => data._id === sectionId
      )

    if (currentSectionIndex === -1) {
      return
    }

    const currentSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.findIndex(
        (data) => data._id === subSectionId
      )

    const currentSection =
      courseSectionData[currentSectionIndex]

    // NEXT VIDEO IN SAME SECTION
    if (
      currentSubSectionIndex <
      currentSection.subSection.length - 1
    ) {
      const nextSubSectionId =
        currentSection.subSection[
          currentSubSectionIndex + 1
        ]._id

      navigate(
        `/view-course/${courseId}/section/${sectionId}/sub-section/${nextSubSectionId}`
      )

      return
    }

    // NEXT SECTION
    const nextSection =
      courseSectionData[currentSectionIndex + 1]

    if (!nextSection) {
      return
    }

    const nextSubSectionId =
      nextSection.subSection?.[0]?._id

    if (!nextSubSectionId) {
      return
    }

    navigate(
      `/view-course/${courseId}/section/${nextSection._id}/sub-section/${nextSubSectionId}`
    )
  }

  // PREVIOUS VIDEO
  const goToPrevVideo = () => {
    if (
      !courseSectionData ||
      courseSectionData.length === 0
    ) {
      return
    }

    const currentSectionIndex =
      courseSectionData.findIndex(
        (data) => data._id === sectionId
      )

    if (currentSectionIndex === -1) {
      return
    }

    const currentSubSectionIndex =
      courseSectionData[currentSectionIndex]?.subSection?.findIndex(
        (data) => data._id === subSectionId
      )

    // PREVIOUS VIDEO IN SAME SECTION
    if (currentSubSectionIndex > 0) {
      const prevSubSectionId =
        courseSectionData[currentSectionIndex].subSection[
          currentSubSectionIndex - 1
        ]._id

      navigate(
        `/view-course/${courseId}/section/${sectionId}/sub-section/${prevSubSectionId}`
      )

      return
    }

    // PREVIOUS SECTION
    const previousSection =
      courseSectionData[currentSectionIndex - 1]

    if (!previousSection) {
      return
    }

    const previousSubSectionId =
      previousSection.subSection?.[
        previousSection.subSection.length - 1
      ]?._id

    if (!previousSubSectionId) {
      return
    }

    navigate(
      `/view-course/${courseId}/section/${previousSection._id}/sub-section/${previousSubSectionId}`
    )
  }

  // MARK LECTURE COMPLETE
  const handleLectureCompletion = async () => {
    try {
      setLoading(true)

      const res = await markLectureAsComplete(
        {
          courseId: courseId,
          subSectionId: subSectionId,
        },
        token
      )

      if (res) {
        dispatch(
          updateCompletedLectures(subSectionId)
        )
      }
    } catch (error) {
      console.log("Error completing lecture:", error)
    } finally {
      setLoading(false)
    }
  }

  // LOADING
  if (!videoData) {
    return (
      <div className="flex min-h-[500px] items-center justify-center rounded-2xl bg-[#29231F] text-[#FFF7F0]">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-[#51463E] border-t-[#F47721]" />

          <p className="text-sm text-[#B9A99C]">
            Loading video...
          </p>
        </div>
      </div>
    )
  }

  // MAIN UI
  return (
    <div className="flex min-w-0 flex-col gap-5 text-[#FFF7F0]">
      {/* VIDEO PLAYER */}
      <div className="relative overflow-hidden rounded-2xl border border-[#51463E] bg-black shadow-xl">
        <video
          key={videoData.videoUrl}
          className="aspect-video w-full bg-black object-contain"
          src={videoData.videoUrl}
          controls
          playsInline
          preload="metadata"
          onEnded={() => setVideoEnded(true)}
          onError={(error) => {
            console.error("VIDEO PLAY ERROR:", error)
            console.log("VIDEO URL:", videoData.videoUrl)
          }}
        />
      </div>

      {/* VIDEO END SCREEN */}
      {videoEnded && (
        <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-5 text-center sm:p-6">
          {/* COMPLETION BUTTON */}
          {!completedLectures.includes(subSectionId) && (
            <IconBtn
              disabled={loading}
              onclick={handleLectureCompletion}
              text={
                !loading
                  ? "Mark As Completed"
                  : "Loading..."
              }
              customClasses="mx-auto max-w-max justify-center rounded-2xl px-5 py-3 text-sm sm:text-base"
            />
          )}

          {/* REWATCH BUTTON */}
          <button
            type="button"
            disabled={loading}
            onClick={() => {
              setVideoEnded(false)

              const video = document.querySelector("video")

              if (video) {
                video.currentTime = 0
                video.play()
              }
            }}
            className="mx-auto mt-3 block rounded-2xl border border-[#51463E] bg-[#29231F] px-5 py-3 text-sm font-semibold text-[#E8DCD2] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52] disabled:cursor-not-allowed disabled:opacity-50 sm:text-base"
          >
            Rewatch
          </button>

          {/* NAVIGATION */}
          <div className="mt-8 flex flex-wrap justify-center gap-3 sm:gap-4">
            {!isFirstVideo() && (
              <button
                disabled={loading}
                onClick={goToPrevVideo}
                className="rounded-2xl border border-[#51463E] bg-[#29231F] px-5 py-3 text-sm font-semibold text-[#E8DCD2] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52] disabled:cursor-not-allowed disabled:opacity-50"
              >
                ← Prev
              </button>
            )}

            {!isLastVideo() && (
              <button
                disabled={loading}
                onClick={goToNextVideo}
                className="rounded-2xl bg-[#F47721] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-50"
              >
                Next →
              </button>
            )}
          </div>
        </div>
      )}

      {/* VIDEO INFORMATION */}
      <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          {/* TITLE */}
          <div className="min-w-0">
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#FF9A52]">
              Current Lecture
            </p>

            <h1 className="break-words text-xl font-bold text-[#FFF7F0] sm:text-2xl">
              {videoData.title}
            </h1>
          </div>

          {/* DURATION */}
          {videoData.timeDuration && (
            <div className="flex w-fit shrink-0 items-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-2 text-sm text-[#E8DCD2]">
              <FiClock className="text-[#FF9A52]" />
              {videoData.timeDuration}
            </div>
          )}
        </div>

        {/* DIVIDER */}
        <div className="my-5 h-px bg-[#51463E]" />

        {/* DESCRIPTION */}
        <p className="whitespace-pre-line break-words text-sm leading-6 text-[#B9A99C]">
          {videoData.description}
        </p>
      </div>
    </div>
  )
}

export default VideoDetails
