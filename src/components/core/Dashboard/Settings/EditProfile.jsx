
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  FiUser,
  FiCalendar,
  FiPhone,
  FiEdit3,
  FiSave,
  FiX,
} from "react-icons/fi";

import { updateProfile } from "../../../../services/operations/SettingsAPI";

const genders = [
  "Male",
  "Female",
  "Non-Binary",
  "Prefer not to say",
  "Other",
];

export default function EditProfile() {
  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const formatDate = (date) => {
    if (!date) return "";
    return new Date(date).toISOString().split("T")[0];
  };

  const submitProfileForm = async (data) => {
    try {
      console.log("PROFILE UPDATE DATA:", data);

      await dispatch(updateProfile(token, data));

      navigate("/dashboard/my-profile");
    } catch (error) {
      console.log("PROFILE UPDATE ERROR:", error);
    }
  };

  const inputClasses = (hasError) =>
    `w-full rounded-2xl border bg-[#29231F] py-3 text-sm text-[#FFF7F0] outline-none transition-colors duration-200 placeholder:text-[#8F8176] ${
      hasError
        ? "border-red-500 focus:border-red-500"
        : "border-[#51463E] focus:border-[#F47721]"
    }`;

  const labelClasses =
    "mb-2 block text-sm font-medium text-[#E8DCD2]";

  const iconClasses =
    "absolute left-4 top-1/2 -translate-y-1/2 text-[#B9A99C]";

  const errorClasses = "mt-1.5 text-xs text-red-400";

  return (
    <div className="mx-auto w-full max-w-[950px] px-4 pb-12">
      {/* Header */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] text-[#C45D1B]">
            <FiUser size={22} />
          </div>

          <div>
            <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
              Edit Profile
            </h1>

            <p className="mt-1 text-sm text-[#756B63]">
              Update your personal information and profile details
            </p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(submitProfileForm)}>
        {/* Profile Card */}
        <div className="w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-lg">
          <div className="h-1.5 w-full bg-[#F47721]" />

          {/* Card Header */}
          <div className="border-b border-[#51463E] px-5 py-5 sm:px-6 md:px-8">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#29231F]">
                <FiEdit3 className="text-[#FF9A52]" size={20} />
              </div>

              <div>
                <h2 className="text-lg font-semibold text-[#FFF7F0]">
                  Personal Information
                </h2>

                <p className="text-xs text-[#B9A99C]">
                  Keep your profile information up to date
                </p>
              </div>
            </div>
          </div>

          {/* Card Body */}
          <div className="space-y-7 p-5 sm:p-6 md:p-8">
            {/* Name */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* First Name */}
              <div className="min-w-0">
                <label htmlFor="firstName" className={labelClasses}>
                  First Name
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiUser className={iconClasses} size={18} />

                  <input
                    id="firstName"
                    type="text"
                    placeholder="Enter first name"
                    defaultValue={user?.firstName || ""}
                    className={`${inputClasses(!!errors.firstName)} pl-11 pr-4`}
                    {...register("firstName", {
                      required: "First name is required",
                    })}
                  />
                </div>

                {errors.firstName && (
                  <p className={errorClasses}>
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="min-w-0">
                <label htmlFor="lastName" className={labelClasses}>
                  Last Name
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiUser className={iconClasses} size={18} />

                  <input
                    id="lastName"
                    type="text"
                    placeholder="Enter last name"
                    defaultValue={user?.lastName || ""}
                    className={`${inputClasses(!!errors.lastName)} pl-11 pr-4`}
                    {...register("lastName", {
                      required: "Last name is required",
                    })}
                  />
                </div>

                {errors.lastName && (
                  <p className={errorClasses}>
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/* DOB + Gender */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* Date of Birth */}
              <div className="min-w-0">
                <label htmlFor="dateOfBirth" className={labelClasses}>
                  Date of Birth
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiCalendar className={iconClasses} size={18} />

                  <input
                    id="dateOfBirth"
                    type="date"
                    defaultValue={formatDate(
                      user?.additionalDetails?.dateOfBirth
                    )}
                    className={`${inputClasses(!!errors.dateOfBirth)} pl-11 pr-4 [color-scheme:dark]`}
                    {...register("dateOfBirth", {
                      required: "Date of birth is required",
                      validate: (value) =>
                        value <= new Date().toISOString().split("T")[0] ||
                        "Date cannot be in the future",
                    })}
                  />
                </div>

                {errors.dateOfBirth && (
                  <p className={errorClasses}>
                    {errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="min-w-0">
                <label htmlFor="gender" className={labelClasses}>
                  Gender
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <select
                  id="gender"
                  defaultValue={
                    user?.additionalDetails?.gender || "Prefer not to say"
                  }
                  className={`${inputClasses(!!errors.gender)} px-4`}
                  {...register("gender", {
                    required: "Please select your gender",
                  })}
                >
                  {genders.map((gender) => (
                    <option
                      key={gender}
                      value={gender}
                      className="bg-[#29231F] text-[#FFF7F0]"
                    >
                      {gender}
                    </option>
                  ))}
                </select>

                {errors.gender && (
                  <p className={errorClasses}>
                    {errors.gender.message}
                  </p>
                )}
              </div>
            </div>

            {/* Contact + About */}
            <div className="grid gap-5 md:grid-cols-2">
              {/* Contact Number */}
              <div className="min-w-0">
                <label htmlFor="contactNumber" className={labelClasses}>
                  Contact Number
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <div className="relative">
                  <FiPhone className={iconClasses} size={18} />

                  <input
                    id="contactNumber"
                    type="tel"
                    placeholder="Enter contact number"
                    defaultValue={
                      user?.additionalDetails?.contactNumber || ""
                    }
                    className={`${inputClasses(!!errors.contactNumber)} pl-11 pr-4`}
                    {...register("contactNumber", {
                      required: "Contact number is required",
                      minLength: {
                        value: 10,
                        message: "Enter a valid contact number",
                      },
                      maxLength: {
                        value: 12,
                        message: "Enter a valid contact number",
                      },
                    })}
                  />
                </div>

                {errors.contactNumber && (
                  <p className={errorClasses}>
                    {errors.contactNumber.message}
                  </p>
                )}
              </div>

              {/* About */}
              <div className="min-w-0">
                <label htmlFor="about" className={labelClasses}>
                  About
                  <span className="ml-1 text-[#FF9A52]">*</span>
                </label>

                <textarea
                  id="about"
                  rows={1}
                  placeholder="Tell us something about yourself"
                  defaultValue={user?.additionalDetails?.about || ""}
                  className={`${inputClasses(!!errors.about)} resize-none px-4`}
                  {...register("about", {
                    required: "About is required",
                  })}
                />

                {errors.about && (
                  <p className={errorClasses}>
                    {errors.about.message}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => navigate("/dashboard/my-profile")}
            className="flex items-center justify-center gap-2 rounded-2xl border border-[#E8D8CB] bg-white px-6 py-3 text-sm font-semibold text-[#756B63] transition-colors duration-200 hover:bg-[#F9EBDD]"
          >
            <FiX size={18} />
            Cancel
          </button>

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:scale-[0.98]"
          >
            <FiSave size={18} />
            Save Changes
          </button>
        </div>
      </form>
    </div>
  );
}
