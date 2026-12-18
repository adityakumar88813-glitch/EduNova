
import { useState } from "react"
import { VscSignOut } from "react-icons/vsc"
import { useDispatch, useSelector } from "react-redux"
import { useNavigate } from "react-router-dom"

import { sidebarLinks } from "../../../data/dashboard-links"
import { logout } from "../../../services/operations/authAPI"
import ConfirmationModal from "../../common/ConfirmationModal"
import SidebarLink from "./SidebarLink"

export default function Sidebar() {
  const { user, loading: profileLoading } = useSelector(
    (state) => state.profile
  )
  const { loading: authLoading } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const [confirmationModal, setConfirmationModal] = useState(null)

  if (profileLoading || authLoading) {
    return (
      <div className="grid h-[calc(100vh-3.5rem)] w-full min-w-[220px] max-w-[260px] place-items-center border-r border-[#51463E] bg-[#29231F]">
        <div className="spinner"></div>
      </div>
    )
  }

  return (
    <>
      <div className="flex h-[calc(100vh-3.5rem)] w-full min-w-[220px] max-w-[260px] flex-col overflow-y-auto border-r border-[#51463E] bg-[#29231F] py-8 sm:py-10">
        {/* Dashboard Links */}
        <div className="flex flex-col gap-1">
          {sidebarLinks.map((link) => {
            if (link.type && user?.accountType !== link.type) return null

            return (
              <SidebarLink
                key={link.id}
                link={link}
                iconName={link.icon}
              />
            )
          })}
        </div>

        {/* Divider */}
        <div className="mx-auto my-6 h-px w-10/12 bg-[#51463E]" />

        {/* Settings and Logout */}
        <div className="flex flex-col gap-1">
          <SidebarLink
            link={{ name: "Settings", path: "/dashboard/settings" }}
            iconName="VscSettingsGear"
          />

          <button
            onClick={() =>
              setConfirmationModal({
                text1: "Are you sure?",
                text2: "You will be logged out of your account.",
                btn1Text: "Logout",
                btn2Text: "Cancel",
                btn1Handler: () => dispatch(logout(navigate)),
                btn2Handler: () => setConfirmationModal(null),
              })
            }
            className="mx-3 flex items-center rounded-2xl px-5 py-3 text-sm font-medium text-[#B9A99C] transition-colors duration-200 hover:bg-[#352D27] hover:text-[#FF9A52]"
          >
            <div className="flex items-center gap-x-3">
              <VscSignOut className="text-lg" />
              <span>Logout</span>
            </div>
          </button>
        </div>
      </div>

      {confirmationModal && (
        <ConfirmationModal modalData={confirmationModal} />
      )}
    </>
  )
}
