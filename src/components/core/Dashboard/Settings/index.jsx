
import { FiSettings, FiShield, FiAlertTriangle } from "react-icons/fi";

import ChangeProfilePicture from "./ChangeProfilePicture";
import DeleteAccount from "./DeleteAccount";
import EditProfile from "./EditProfile";
import UpdatePassword from "./UpdatePassword";

export default function Settings() {
  return (
    <div className="mx-auto w-full max-w-[1000px] px-3 pb-16 sm:px-5">
      {/* Page Header */}
      <div className="mb-10 flex items-center gap-4 rounded-2xl border border-[#EEDFD2] bg-white p-5 shadow-sm sm:p-6">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#C45D1B]">
          <FiSettings size={24} />
        </div>

        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
            Account Settings
          </h1>

          <p className="mt-1 text-sm text-[#756B63]">
            Manage your profile, password and account preferences
          </p>
        </div>
      </div>

      {/* Profile Settings */}
      <section>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F9EBDD] text-[#C45D1B]">
            <FiSettings size={19} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#29231F]">
              Profile Settings
            </h2>
            <p className="mt-1 text-xs text-[#756B63]">
              Manage your personal details and profile picture.
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <ChangeProfilePicture />
          <EditProfile />
        </div>
      </section>

      {/* Security */}
      <section className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#F9EBDD] text-[#C45D1B]">
            <FiShield size={19} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-[#29231F]">
              Security
            </h2>

            <p className="mt-1 text-xs text-[#756B63]">
              Keep your account secure by updating your password regularly.
            </p>
          </div>
        </div>

        <UpdatePassword />
      </section>

      {/* Danger Zone */}
      <section className="mt-12">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
            <FiAlertTriangle size={19} />
          </div>

          <div>
            <h2 className="text-xl font-semibold text-red-700">
              Danger Zone
            </h2>

            <p className="mt-1 text-xs text-[#756B63]">
              These actions are permanent. Please proceed carefully.
            </p>
          </div>
        </div>

        <DeleteAccount />
      </section>
    </div>
  );
}
