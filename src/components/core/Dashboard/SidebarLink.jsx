
import * as Icons from "react-icons/vsc"
import { useDispatch } from "react-redux"
import { NavLink, matchPath, useLocation } from "react-router-dom"

import { resetCourseState } from "../../../slices/courseSlice"

export default function SidebarLink({ link, iconName }) {
  const Icon = Icons[iconName]
  const location = useLocation()
  const dispatch = useDispatch()

  const matchRoute = (route) => {
    return matchPath({ path: route }, location.pathname)
  }

  const isActive = matchRoute(link.path)

  return (
    <NavLink
      to={link.path}
      onClick={() => dispatch(resetCourseState())}
      className={`relative mx-3 flex items-center rounded-2xl px-5 py-3 text-sm font-medium transition-colors duration-200 ${
        isActive
          ? "bg-[#F47721] text-white"
          : "bg-transparent text-[#B9A99C] hover:bg-[#352D27] hover:text-[#FF9A52]"
      }`}
    >
      <span
        className={`absolute left-0 top-1/2 h-6 w-1 -translate-y-1/2 rounded-r-full bg-white transition-opacity duration-200 ${
          isActive ? "opacity-100" : "opacity-0"
        }`}
      />

      <div className="flex items-center gap-x-3">
        <Icon className="shrink-0 text-lg" />
        <span>{link.name}</span>
      </div>
    </NavLink>
  )
}
