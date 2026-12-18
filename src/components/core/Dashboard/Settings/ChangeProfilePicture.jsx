
import { useEffect, useRef, useState } from "react";
import {
  FiCheck,
  FiImage,
  FiUpload,
  FiX,
} from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-hot-toast";

import { updateDisplayPicture } from "../../../../services/operations/SettingsAPI";

export default function ChangeProfilePicture() {
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);

  const dispatch = useDispatch();

  const [loading, setLoading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [previewSource, setPreviewSource] = useState(null);

  const fileInputRef = useRef(null);

  // SELECT IMAGE
  const handleClick = () => {
    if (!loading) {
      fileInputRef.current?.click();
    }
  };

  // FILE CHANGE
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/gif",
      "image/webp",
    ];

    if (!allowedTypes.includes(file.type)) {
      toast.error("Please select a JPG, PNG, GIF or WEBP image.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image size must be less than 5MB.");
      return;
    }

    setImageFile(file);
  };

  // PREVIEW
  useEffect(() => {
    if (!imageFile) {
      setPreviewSource(null);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setPreviewSource(reader.result);
    };

    reader.readAsDataURL(imageFile);

    return () => {
      reader.onload = null;
    };
  }, [imageFile]);

  // UPLOAD
  const handleFileUpload = async () => {
    if (!imageFile) {
      toast.error("Please select an image first.");
      return;
    }

    if (!token) {
      toast.error("Please login again.");
      return;
    }

    try {
      setLoading(true);

      const formData = new FormData();

      formData.append("displayPicture", imageFile);

      console.log("Uploading:", imageFile.name);

      await dispatch(
        updateDisplayPicture(token, formData)
      );

      toast.success("Profile picture updated successfully!");

      setImageFile(null);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error) {
      console.error(
        "PROFILE PICTURE UPDATE ERROR:",
        error
      );

      toast.error("Could not update profile picture.");
    } finally {
      setLoading(false);
    }
  };

  // CANCEL
  const handleCancel = () => {
    setImageFile(null);
    setPreviewSource(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="my-6 w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-lg sm:my-8">

      {/* HEADER */}
      <div className="border-b border-[#51463E] px-4 py-5 sm:px-6 md:px-8">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#29231F] text-[#FF9A52]">
            <FiImage size={21} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#FFF7F0]">
              Profile Picture
            </h2>

            <p className="mt-1 text-xs text-[#B9A99C]">
              Update your profile photo
            </p>
          </div>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex flex-col gap-6 p-4 sm:p-6 md:flex-row md:items-center md:gap-8 md:p-8">

        {/* IMAGE */}
        <div className="relative mx-auto shrink-0 md:mx-0">
          <img
            src={
              previewSource ||
              user?.image ||
              `https://api.dicebear.com/5.x/initials/svg?seed=${
                user?.firstName || "User"
              }`
            }
            alt={`profile-${user?.firstName || "user"}`}
            className="h-28 w-28 rounded-full border-4 border-[#51463E] bg-[#29231F] object-cover shadow-xl sm:h-32 sm:w-32"
          />

          {previewSource && (
            <div className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#352D27] bg-[#F47721] text-white shadow-lg">
              <FiCheck size={17} />
            </div>
          )}
        </div>

        {/* DETAILS */}
        <div className="min-w-0 flex-1">
          <h3 className="text-center text-base font-semibold text-[#FFF7F0] md:text-left">
            {imageFile
              ? "New profile picture selected"
              : "Choose a profile picture"}
          </h3>

          <p className="mx-auto mt-2 max-w-[500px] text-center text-sm leading-6 text-[#B9A99C] md:mx-0 md:text-left">
            Upload a clear profile picture. This image will be displayed
            across your EduNova profile.
          </p>

          {/* FILE INFO */}
          {imageFile && (
            <div className="mt-4 flex min-w-0 items-center gap-3 rounded-2xl border border-[#51463E] bg-[#29231F] p-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#352D27]">
                <FiImage className="text-[#FF9A52]" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-[#FFF7F0]">
                  {imageFile.name}
                </p>

                <p className="mt-1 text-xs text-[#B9A99C]">
                  {(imageFile.size / 1024 / 1024).toFixed(2)} MB
                </p>
              </div>
            </div>
          )}

          {/* BUTTONS */}
          <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:flex-wrap">

            {/* FILE INPUT */}
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
              accept="image/png,image/jpeg,image/gif,image/webp"
            />

            {/* SELECT */}
            <button
              type="button"
              onClick={handleClick}
              disabled={loading}
              className="flex items-center justify-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-5 py-2.5 text-sm font-semibold text-[#FFF7F0] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiImage size={17} />
              Select Image
            </button>

            {/* CANCEL */}
            {imageFile && (
              <button
                type="button"
                onClick={handleCancel}
                disabled={loading}
                className="flex items-center justify-center gap-2 rounded-2xl border border-[#51463E] bg-transparent px-5 py-2.5 text-sm font-semibold text-[#B9A99C] transition-colors duration-200 hover:bg-[#29231F] hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <FiX size={17} />
                Cancel
              </button>
            )}

            {/* UPLOAD */}
            <button
              type="button"
              onClick={handleFileUpload}
              disabled={!imageFile || loading}
              className="flex items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FiUpload size={17} />
              {loading ? "Uploading..." : "Upload"}
            </button>
          </div>

          {/* REQUIREMENTS */}
          <div className="mt-5 flex flex-wrap justify-center gap-x-4 gap-y-2 text-xs text-[#B9A99C] md:justify-start">
            <span>JPG</span>
            <span>PNG</span>
            <span>GIF</span>
            <span>WEBP</span>
            <span>Max 5MB</span>
          </div>
        </div>
      </div>
    </div>
  );
}
