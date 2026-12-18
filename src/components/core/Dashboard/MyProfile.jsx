
import { RiEditBoxLine } from "react-icons/ri";
import { FiUser, FiMail, FiPhone, FiCalendar } from "react-icons/fi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { formattedDate } from "../../../utils/dateFormatter";
import IconBtn from "../../common/IconBtn";

export default function MyProfile() {
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();

  const about = user?.additionalDetails?.about;
  const gender = user?.additionalDetails?.gender;
  const contactNumber = user?.additionalDetails?.contactNumber;
  const dateOfBirth = user?.additionalDetails?.dateOfBirth;

  return (
    <div className="mx-auto w-full max-w-[950px] min-w-0 px-3 pb-12 sm:px-5">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
          My Profile
        </h1>

        <p className="mt-2 text-sm text-[#756B63]">
          View and manage your personal information
        </p>
      </div>

      {/* Profile Header */}
      <div className="flex flex-col justify-between gap-6 rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-sm sm:p-6 md:flex-row md:items-center md:px-8">
        <div className="flex min-w-0 items-center gap-4 sm:gap-5">
          {/* Profile Image */}
          <div className="relative shrink-0">
            <img
              src={
                user?.image ||
                `https://api.dicebear.com/5.x/initials/svg?seed=${
                  user?.firstName || "User"
                }`
              }
              alt={`profile-${user?.firstName || "user"}`}
              className="h-[72px] w-[72px] rounded-full border-2 border-[#F47721] object-cover sm:h-[80px] sm:w-[80px]"
            />

            <div className="absolute bottom-0 right-0 h-4 w-4 rounded-full border-2 border-[#352D27] bg-green-400" />
          </div>

          {/* User Info */}
          <div className="min-w-0">
            <h2 className="break-words text-lg font-semibold text-[#FFF7F0] sm:text-xl">
              {user?.firstName || "User"} {user?.lastName || ""}
            </h2>

            <p className="mt-1 flex min-w-0 items-center gap-2 break-all text-sm text-[#B9A99C]">
              <FiMail className="shrink-0" size={15} />
              {user?.email || "Email not available"}
            </p>
          </div>
        </div>

        <button
          onClick={() => navigate("/dashboard/settings")}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47721] px-5 py-3 font-semibold text-white transition-colors duration-200 hover:bg-[#E56513] active:scale-[0.98] md:w-auto"
        >
          <RiEditBoxLine size={18} />
          Edit Profile
        </button>
      </div>

      {/* About */}
      <div className="my-8 rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-sm sm:p-6 md:p-8">
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#FFF7F0]">
              About
            </h2>

            <p className="mt-1 text-xs text-[#B9A99C]">
              A short description about yourself
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard/settings")}
            className="flex shrink-0 items-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-3 py-2 text-sm font-medium text-[#E8DCD2] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52] sm:px-4"
          >
            <RiEditBoxLine size={16} />
            Edit
          </button>
        </div>

        <div className="rounded-2xl border border-[#51463E] bg-[#29231F] p-4 sm:p-5">
          <p
            className={`break-words text-sm leading-6 ${
              about ? "text-[#E8DCD2]" : "text-[#8F8176]"
            }`}
          >
            {about || "Write something about yourself..."}
          </p>
        </div>
      </div>

      {/* Personal Details */}
      <div className="rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-sm sm:p-6 md:p-8">
        {/* Heading */}
        <div className="mb-7 flex items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[#FFF7F0]">
              Personal Details
            </h2>

            <p className="mt-1 text-xs text-[#B9A99C]">
              Your personal information
            </p>
          </div>

          <button
            onClick={() => navigate("/dashboard/settings")}
            className="flex shrink-0 items-center gap-2 rounded-2xl border border-[#51463E] bg-[#29231F] px-3 py-2 text-sm font-medium text-[#E8DCD2] transition-colors duration-200 hover:border-[#F47721] hover:text-[#FF9A52] sm:px-4"
          >
            <RiEditBoxLine size={16} />
            Edit
          </button>
        </div>

        {/* Details Grid */}
        <div className="grid min-w-0 gap-4 sm:grid-cols-2 sm:gap-5">
          <DetailItem
            icon={<FiUser />}
            label="First Name"
            value={user?.firstName}
          />

          <DetailItem
            icon={<FiUser />}
            label="Last Name"
            value={user?.lastName}
          />

          <DetailItem
            icon={<FiMail />}
            label="Email"
            value={user?.email}
          />

          <DetailItem
            icon={<FiPhone />}
            label="Phone Number"
            value={contactNumber}
            fallback="Add Contact Number"
          />

          <DetailItem
            icon={<FiUser />}
            label="Gender"
            value={gender}
            fallback="Add Gender"
          />

          <DetailItem
            icon={<FiCalendar />}
            label="Date of Birth"
            value={
              dateOfBirth
                ? formattedDate(dateOfBirth)
                : null
            }
            fallback="Add Date Of Birth"
          />
        </div>
      </div>
    </div>
  );
}

/* Detail Item */
function DetailItem({ icon, label, value, fallback }) {
  return (
    <div className="flex min-w-0 items-start gap-4 rounded-2xl border border-[#51463E] bg-[#29231F] p-4 transition-colors duration-200 hover:border-[#F47721]">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-[#51463E] bg-[#352D27] text-[#FF9A52]">
        {icon}
      </div>

      <div className="min-w-0 flex-1">
        <p className="mb-1 text-xs text-[#B9A99C]">
          {label}
        </p>

        <p
          className={`break-words text-sm font-medium ${
            value
              ? "text-[#FFF7F0]"
              : "text-[#8F8176]"
          }`}
        >
          {value || fallback || "Not available"}
        </p>
      </div>
    </div>
  );
}
