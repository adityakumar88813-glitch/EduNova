
import { useState } from "react";
import { FiTrash2, FiAlertTriangle, FiX } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { deleteProfile } from "../../../../services/operations/SettingsAPI";

export default function DeleteAccount() {
  const { token } = useSelector((state) => state.auth);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showModal, setShowModal] = useState(false);

  const handleDeleteAccount = async () => {
    try {
      await dispatch(deleteProfile(token, navigate));
      setShowModal(false);
    } catch (error) {
      console.log("DELETE ACCOUNT ERROR:", error);
    }
  };

  return (
    <>
      {/* Delete Account Card */}
      <div className="my-10 w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-lg">
        <div className="flex flex-col gap-6 p-5 sm:p-6 md:flex-row md:p-8">
          {/* Icon */}
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-[#51463E] bg-[#29231F]">
            <FiTrash2 className="text-2xl text-[#F47721]" />
          </div>

          {/* Content */}
          <div className="min-w-0 flex-1">
            <h2 className="text-xl font-semibold text-[#FFF7F0]">
              Delete Account
            </h2>

            <p className="mt-2 text-sm font-medium text-[#FF9A52]">
              Are you sure you want to delete your account?
            </p>

            <p className="mt-2 max-w-[650px] text-sm leading-6 text-[#B9A99C]">
              This action is permanent and cannot be undone. Your profile,
              courses, and other account-related information may be removed
              permanently.
            </p>

            {/* Delete Button */}
            <button
              type="button"
              onClick={() => setShowModal(true)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl border border-red-500/30 bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-700 active:scale-[0.98] sm:w-fit"
            >
              <FiTrash2 size={17} />
              Delete My Account
            </button>
          </div>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/75 px-4 py-6 backdrop-blur-sm">
          <div className="w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] p-5 shadow-2xl sm:p-6">
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-red-500/30 bg-red-500/10">
                  <FiAlertTriangle
                    className="text-red-400"
                    size={22}
                  />
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-[#FFF7F0]">
                    Delete Account?
                  </h3>

                  <p className="mt-1 text-xs text-[#B9A99C]">
                    This action cannot be undone.
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="shrink-0 rounded-2xl p-2 text-[#B9A99C] transition-colors duration-200 hover:bg-[#51463E] hover:text-[#FFF7F0]"
              >
                <FiX size={20} />
              </button>
            </div>

            {/* Warning */}
            <div className="mt-6 rounded-2xl border border-red-500/30 bg-red-500/10 p-4">
              <p className="text-sm leading-6 text-[#E8DCD2]">
                Deleting your account will permanently remove your account
                information. You will not be able to recover it later.
              </p>
            </div>

            {/* Buttons */}
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="flex-1 rounded-2xl border border-[#51463E] bg-[#29231F] px-4 py-3 text-sm font-semibold text-[#E8DCD2] transition-colors duration-200 hover:bg-[#51463E]"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleDeleteAccount}
                className="flex flex-1 items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-red-700 active:scale-[0.98]"
              >
                <FiTrash2 size={17} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
