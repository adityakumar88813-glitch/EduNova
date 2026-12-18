
import { useEffect, useState } from "react"
import { useDropzone } from "react-dropzone"
import {
  FiUploadCloud,
  FiX,
  FiCheckCircle,
  FiPlayCircle,
} from "react-icons/fi"

export default function Upload({
  name,
  label,
  register,
  setValue,
  errors,
  video = false,
  viewData = null,
  editData = null,
}) {
  const [selectedFile, setSelectedFile] = useState(null)
  const [previewSource, setPreviewSource] = useState(
    viewData || editData || ""
  )

  useEffect(() => {
    if (viewData) {
      setPreviewSource(viewData)
    } else if (editData) {
      setPreviewSource(editData)
    } else if (!selectedFile) {
      setPreviewSource("")
    }
  }, [viewData, editData, selectedFile])

  // =====================================================
  // FILE SELECT / DROP
  // =====================================================
  const onDrop = (acceptedFiles) => {
    const file = acceptedFiles?.[0]

    if (!file) return

    setSelectedFile(file)

    // Local preview
    const previewURL = URL.createObjectURL(file)
    setPreviewSource(previewURL)
  }

  // =====================================================
  // DROPZONE
  // =====================================================
  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: video
      ? {
          "video/mp4": [".mp4"],
          "video/webm": [".webm"],
          "video/quicktime": [".mov"],
        }
      : {
          "image/jpeg": [".jpeg", ".jpg"],
          "image/png": [".png"],
          "image/webp": [".webp"],
        },

    maxFiles: 1,
    multiple: false,
    onDrop,
  })

  // =====================================================
  // REGISTER FIELD
  // =====================================================
  useEffect(() => {
    register(name, {
      required: !viewData,
    })
  }, [register, name, viewData])

  // =====================================================
  // SET SELECTED FILE IN REACT-HOOK-FORM
  // =====================================================
  useEffect(() => {
    if (selectedFile) {
      setValue(name, selectedFile)
    }
  }, [selectedFile, name, setValue])

  // =====================================================
  // CLEANUP LOCAL VIDEO / IMAGE URL
  // =====================================================
  useEffect(() => {
    return () => {
      if (previewSource?.startsWith("blob:")) {
        URL.revokeObjectURL(previewSource)
      }
    }
  }, [previewSource])

  // =====================================================
  // REMOVE FILE
  // =====================================================
  const removeFile = () => {
    if (previewSource?.startsWith("blob:")) {
      URL.revokeObjectURL(previewSource)
    }

    setPreviewSource("")
    setSelectedFile(null)
    setValue(name, null)
  }

  return (
    <div className="w-full space-y-4">

      {/* LABEL */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <label
          htmlFor={name}
          className="text-sm font-semibold tracking-wide text-[#E8DCD2]"
        >
          {label}

          {!viewData && (
            <sup className="ml-1 text-[#F47721]">*</sup>
          )}
        </label>

        {selectedFile && (
          <div className="flex items-center gap-1.5 rounded-full border border-green-400/20 bg-green-400/10 px-3 py-1 text-xs font-medium text-green-400">
            <FiCheckCircle className="text-sm" />
            <span>Selected</span>
          </div>
        )}
      </div>

      {/* MAIN UPLOAD BOX */}
      <div
        className={`
          group relative w-full overflow-hidden
          rounded-2xl border bg-[#29231F]
          transition-all duration-300
          ${
            isDragActive
              ? "border-[#F47721] bg-[#F47721]/5"
              : errors?.[name]
              ? "border-red-400/70"
              : "border-[#51463E] hover:border-[#F47721]/50"
          }
        `}
      >

        {/* FILE EXISTS */}
        {previewSource ? (
          <div className="relative w-full p-3 sm:p-5">

            {/* IMAGE PREVIEW */}
            {!video ? (
              <div className="relative overflow-hidden rounded-xl border border-[#51463E] bg-[#29231F]">
                <img
                  src={previewSource}
                  alt="Preview"
                  className="aspect-video w-full object-cover"
                />

                <div className="absolute left-3 top-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#51463E] bg-[#29231F]/90 px-3 py-1.5 text-xs font-semibold text-[#FFF7F0] backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F47721]" />
                    Image Preview
                  </span>
                </div>
              </div>
            ) : (

              /* VIDEO PREVIEW */
              <div className="relative overflow-hidden rounded-xl border border-[#51463E] bg-black">
                <video
                  key={previewSource}
                  src={previewSource}
                  controls
                  playsInline
                  preload="metadata"
                  className="aspect-video h-auto w-full bg-black object-contain"
                >
                  Your browser does not support the video tag.
                </video>

                {/* Video Badge */}
                <div className="pointer-events-none absolute left-3 top-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-[#51463E] bg-[#29231F]/90 px-3 py-1.5 text-xs font-semibold text-[#FFF7F0] backdrop-blur-sm">
                    <FiPlayCircle className="text-sm text-[#FF9A52]" />
                    Video Preview
                  </span>
                </div>
              </div>
            )}

            {/* SELECTED FILE DETAILS */}
            {selectedFile && (
              <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-[#51463E] bg-[#352D27] px-3 py-3 sm:px-4">

                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-[#FFF7F0]">
                    {selectedFile.name}
                  </p>

                  <p className="mt-1 text-xs text-[#B9A99C]">
                    {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                  </p>
                </div>

                {!viewData && (
                  <button
                    type="button"
                    onClick={removeFile}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#51463E] bg-[#29231F] text-[#B9A99C] transition-all hover:border-red-400/40 hover:bg-red-400/10 hover:text-red-400"
                    title="Remove file"
                  >
                    <FiX className="text-lg" />
                  </button>
                )}
              </div>
            )}

            {/* CHANGE FILE */}
            {!viewData && (
              <div
                {...getRootProps()}
                className="mt-4 flex cursor-pointer items-center justify-center rounded-xl border border-dashed border-[#51463E] bg-[#29231F] px-3 py-4 text-center transition-all hover:border-[#F47721]/60 hover:bg-[#F47721]/5 sm:px-4"
              >
                <input {...getInputProps()} />

                <span className="text-xs text-[#B9A99C]">
                  Want to change the file?{" "}
                  <span className="font-semibold text-[#FF9A52]">
                    Browse another
                  </span>
                </span>
              </div>
            )}
          </div>
        ) : (

          /* EMPTY UPLOAD AREA */
          <div
            {...getRootProps()}
            className="relative flex min-h-[280px] w-full cursor-pointer flex-col items-center justify-center px-4 py-10 text-center sm:min-h-[340px] sm:px-8"
          >
            <input {...getInputProps()} />

            {/* UPLOAD ICON */}
            <div
              className={`
                relative mb-6 flex h-[72px] w-[72px]
                items-center justify-center rounded-2xl border
                transition-all duration-300 sm:h-[78px] sm:w-[78px]
                ${
                  isDragActive
                    ? "scale-110 border-[#F47721]/60 bg-[#F47721]/10"
                    : "border-[#51463E] bg-[#352D27] group-hover:scale-105 group-hover:border-[#F47721]/40"
                }
              `}
            >
              <FiUploadCloud
                className={`
                  text-3xl
                  ${
                    isDragActive
                      ? "text-[#FF9A52]"
                      : "text-[#B9A99C] group-hover:text-[#FF9A52]"
                  }
                `}
              />

              <span
                className={`
                  absolute -right-1 -top-1 h-3 w-3
                  rounded-full border-2 border-[#29231F]
                  ${
                    isDragActive
                      ? "bg-[#F47721]"
                      : "bg-[#756B63] group-hover:bg-[#F47721]"
                  }
                `}
              />
            </div>

            {/* HEADING */}
            <h3 className="text-lg font-semibold text-[#FFF7F0] sm:text-xl">
              {isDragActive
                ? `Drop your ${video ? "video" : "image"} here`
                : `Upload your ${video ? "video" : "image"}`}
            </h3>

            {/* DESCRIPTION */}
            <p className="mt-2 max-w-[400px] text-sm leading-6 text-[#B9A99C]">
              Drag & drop your file here, or{" "}
              <span className="font-semibold text-[#FF9A52]">
                browse
              </span>{" "}
              from your device
            </p>

            {/* DIVIDER */}
            <div className="my-7 flex w-full max-w-[400px] items-center gap-4">
              <div className="h-px flex-1 bg-[#51463E]" />

              <span className="rounded-full border border-[#51463E] bg-[#352D27] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#B9A99C]">
                OR
              </span>

              <div className="h-px flex-1 bg-[#51463E]" />
            </div>

            {/* REQUIREMENTS */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rounded-lg border border-[#51463E] bg-[#352D27] px-3 py-1.5 text-xs font-medium text-[#E8DCD2]">
                {video ? "MP4 / WEBM / MOV" : "JPG / PNG / WEBP"}
              </span>

              <span className="rounded-lg border border-[#51463E] bg-[#352D27] px-3 py-1.5 text-xs font-medium text-[#E8DCD2]">
                16:9 Ratio
              </span>

              <span className="rounded-lg border border-[#51463E] bg-[#352D27] px-3 py-1.5 text-xs font-medium text-[#E8DCD2]">
                1024 × 576
              </span>
            </div>

            <p className="mt-5 text-xs text-[#8F8176]">
              Click anywhere in this area to select a file
            </p>
          </div>
        )}
      </div>

      {/* ERROR MESSAGE */}
      {errors?.[name] && (
        <div className="flex items-center gap-2 px-1 text-xs text-red-400">
          <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
          <span>{label} is required</span>
        </div>
      )}
    </div>
  )
}
