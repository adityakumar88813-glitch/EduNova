
import React, { useEffect, useState } from "react";
import logo from "../../assets/Logo-Full-Light.png";

import { Link, matchPath, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";

import { NavbarLinks } from "../../data/navbarlink";
import { fetchCourseCategories } from "../../services/operations/courseDetailsAPI";

import {
  AiOutlineShoppingCart,
  AiOutlineMenu,
  AiOutlineClose,
  AiOutlineUser,
} from "react-icons/ai";

import { MdKeyboardArrowDown } from "react-icons/md";

const Navbar = () => {
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const { totalItems } = useSelector((state) => state.cart);

  const location = useLocation();

  const [subLinks, setSubLinks] = useState([]);
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  const [showNavbar, setShowNavbar] = useState("top");
  const [lastScrollY, setLastScrollY] = useState(0);

  const getCoursePath = (courseName) => {
    if (
      typeof courseName !== "string" ||
      courseName.trim() === ""
    ) {
      return "/catalog";
    }

    return `/catalog/${courseName
      .trim()
      .replace(/\s+/g, "-")
      .toLowerCase()}`;
  };

  // Fetch course categories
  useEffect(() => {
    const getCategories = async () => {
      try {
        const categories = await fetchCourseCategories();

        console.log(
          "COURSE CATEGORIES IN NAVBAR:",
          JSON.stringify(categories, null, 2)
        );

        if (Array.isArray(categories)) {
          setSubLinks(categories);
        } else {
          setSubLinks([]);
        }
      } catch (error) {
        console.log(
          "ERROR FETCHING COURSES IN NAVBAR:",
          error
        );

        setSubLinks([]);
      }
    };

    getCategories();
  }, []);

  // Active route
  const matchRoute = (route) => {
    if (!route) return false;

    return matchPath(
      {
        path: route,
      },
      location.pathname
    );
  };

  // Navbar scroll
  useEffect(() => {
    const controlNavbar = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY <= 80) {
        setShowNavbar("top");
      } else if (currentScrollY > lastScrollY) {
        setShowNavbar("hide");
      } else {
        setShowNavbar("show");
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", controlNavbar);

    return () => {
      window.removeEventListener("scroll", controlNavbar);
    };
  }, [lastScrollY]);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenu(false);
    setCatalogOpen(false);
  }, [location.pathname]);

  // Close catalog when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest(".catalog-menu")) {
        setCatalogOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, []);

  return (
    <nav
      className={`
        sticky top-0 z-[999]
        h-14 w-full
        border-b border-[#51463E]
        bg-[#29231F]/95
        backdrop-blur-md
        text-white
        transition-transform duration-300 ease-in-out
        ${
          showNavbar === "hide"
            ? "-translate-y-full"
            : "translate-y-0"
        }
      `}
    >
      {/* Main Navbar */}
      <div className="mx-auto flex h-full w-11/12 max-w-maxContent items-center justify-between">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center transition-transform duration-200 hover:scale-[1.02]"
        >
          <img
            src={logo}
            width={150}
            height={40}
            loading="lazy"
            alt="EduNova"
            className="w-[135px] sm:w-[150px]"
          />
        </Link>

        {/* Desktop Navigation */}
        <ul className="hidden items-center gap-x-4 lg:flex xl:gap-x-6">
          {NavbarLinks.map((link, index) => (
            <li key={index}>
              {link?.title === "Catalog" ? (
                <div className="catalog-menu relative">

                  {/* Catalog Button */}
                  <button
                    type="button"
                    onClick={(event) => {
                      event.stopPropagation();
                      setCatalogOpen((prev) => !prev);
                    }}
                    className={`
                      flex cursor-pointer items-center gap-1
                      rounded-lg px-3 py-1.5 font-semibold
                      transition-all duration-200
                      ${
                        catalogOpen ||
                        matchRoute("/catalog/:catalogName")
                          ? "bg-[#51463E] text-[#F47721]"
                          : "text-[#F7EFE8] hover:bg-[#51463E] hover:text-[#F47721]"
                      }
                    `}
                  >
                    <span className="text-sm xl:text-[15px]">
                      Catalog
                    </span>

                    <MdKeyboardArrowDown
                      size={18}
                      className={`transition-transform duration-200 ${
                        catalogOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {/* Catalog Dropdown */}
                  {catalogOpen && (
                    <div className="
                      absolute left-1/2 top-full z-[1000]
                      mt-3 w-[260px] -translate-x-1/2
                      rounded-xl border border-[#51463E]
                      bg-[#29231F] p-3 shadow-2xl
                    ">
                      {/* Arrow */}
                      <div className="
                        absolute -top-2 left-1/2
                        h-4 w-4 -translate-x-1/2 rotate-45
                        border-l border-t border-[#51463E]
                        bg-[#29231F]
                      " />

                      <p className="
                        mb-2 px-3 pt-1 text-xs font-bold
                        uppercase tracking-wider text-[#B9A99C]
                      ">
                        Available Courses
                      </p>

                      <div className="max-h-[280px] overflow-y-auto">
                        {subLinks.length > 0 ? (
                          subLinks.map((subLink, i) => {
                            const categoryName = subLink?.Name;

                            if (
                              typeof categoryName !== "string" ||
                              categoryName.trim() === ""
                            ) {
                              return null;
                            }

                            return (
                              <Link
                                key={subLink?._id || i}
                                to={`/catalog/${categoryName
                                  .trim()
                                  .replace(/\s+/g, "-")
                                  .toLowerCase()}`}
                                onClick={() => setCatalogOpen(false)}
                                className="
                                  flex items-center gap-3
                                  rounded-lg px-3 py-3
                                  text-sm font-medium text-[#E8DED5]
                                  transition-all duration-200
                                  hover:bg-[#51463E]
                                  hover:text-[#F47721]
                                "
                              >
                                <span className="h-2 w-2 shrink-0 rounded-full bg-[#F47721]" />
                                <span>{categoryName}</span>
                              </Link>
                            );
                          })
                        ) : (
                          <p className="
                            px-3 py-6 text-center text-sm
                            text-[#B9A99C]
                          ">
                            No Courses Found
                          </p>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  to={link?.path || "#"}
                  className={`
                    rounded-lg px-3 py-2 text-sm font-semibold
                    transition-all duration-200 xl:text-[15px]
                    ${
                      matchRoute(link?.path)
                        ? "bg-[#F47721] text-white"
                        : "text-[#F7EFE8] hover:bg-[#51463E] hover:text-[#F47721]"
                    }
                  `}
                >
                  {link?.title}
                </Link>
              )}
            </li>
          ))}
        </ul>

        {/* Right Side */}
        <div className="flex items-center gap-2 sm:gap-3">

          {/* Cart */}
          {user && user?.accountType !== "Instructor" && (
            <Link
              to="/dashboard/cart"
              className="relative"
              title="Shopping Cart"
            >
              <div className="
                flex h-9 w-9 items-center justify-center
                rounded-full text-[#F7EFE8]
                transition-all duration-200
                hover:bg-[#51463E] hover:text-[#F47721]
              ">
                <AiOutlineShoppingCart size={22} />
              </div>

              {totalItems > 0 && (
                <span className="
                  absolute -right-1 -top-1
                  flex h-5 w-5 items-center justify-center
                  rounded-full bg-[#F47721]
                  text-[10px] font-bold text-white
                ">
                  {totalItems}
                </span>
              )}
            </Link>
          )}

          {/* Profile */}
          {token !== null && user && (
            <Link
              to="/dashboard/my-profile"
              title="My Profile"
              className={`
                flex items-center gap-2 rounded-lg px-2 py-1
                transition-all duration-200
                ${
                  matchRoute("/dashboard/my-profile")
                    ? "bg-[#51463E]"
                    : "hover:bg-[#51463E]"
                }
              `}
            >
              {user?.image ? (
                <img
                  src={user.image}
                  alt="Profile"
                  className="
                    h-8 w-8 rounded-full
                    border border-[#75665B] object-cover
                  "
                />
              ) : (
                <div className="
                  flex h-8 w-8 items-center justify-center
                  rounded-full bg-[#F47721] text-white
                ">
                  <AiOutlineUser size={18} />
                </div>
              )}

              <span className="
                hidden text-sm font-semibold
                text-[#F7EFE8] md:block
              ">
                {user?.firstName || "Profile"}
              </span>
            </Link>
          )}

          {/* Login and Signup */}
          {token === null && (
            <div className="hidden items-center gap-2 sm:flex">

              <Link to="/login">
                <button
                  type="button"
                  className={`
                    rounded-lg px-3 py-1.5 text-sm font-semibold
                    transition-all duration-200
                    ${
                      matchRoute("/login")
                        ? "border border-[#F47721] text-[#F47721]"
                        : "border border-[#75665B] bg-[#352D27] text-[#F7EFE8] hover:border-[#F47721] hover:text-[#F47721]"
                    }
                  `}
                >
                  Log in
                </button>
              </Link>

              <Link to="/signup">
                <button
                  type="button"
                  className={`
                    rounded-lg px-3 py-1.5 text-sm font-semibold
                    transition-all duration-200
                    ${
                      matchRoute("/signup")
                        ? "bg-[#E56513] text-white"
                        : "bg-[#F47721] text-white hover:bg-[#E56513]"
                    }
                  `}
                >
                  Sign Up
                </button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileMenu((prev) => !prev)}
            className="
              flex h-9 w-9 items-center justify-center
              rounded-lg text-[#F7EFE8]
              transition-all hover:bg-[#51463E]
              sm:hidden
            "
          >
            {mobileMenu ? (
              <AiOutlineClose size={23} />
            ) : (
              <AiOutlineMenu size={23} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenu && (
        <div className="
          absolute left-0 top-14 z-[1000] w-full
          border-b border-[#51463E]
          bg-[#29231F] px-5 py-5 shadow-xl sm:hidden
        ">
          <div className="flex flex-col gap-2">

            {/* Mobile Profile */}
            {token !== null && user && (
              <Link
                to="/dashboard/my-profile"
                className="
                  mb-2 flex items-center gap-3
                  rounded-xl border border-[#51463E]
                  bg-[#352D27] px-4 py-3
                  transition-all hover:border-[#F47721]
                "
              >
                {user?.image ? (
                  <img
                    src={user.image}
                    alt="Profile"
                    className="
                      h-10 w-10 rounded-full
                      border border-[#75665B] object-cover
                    "
                  />
                ) : (
                  <div className="
                    flex h-10 w-10 items-center justify-center
                    rounded-full bg-[#F47721] text-white
                  ">
                    <AiOutlineUser size={20} />
                  </div>
                )}

                <div className="flex flex-col">
                  <span className="text-xs text-[#B9A99C]">
                    My Account
                  </span>
                  <span className="text-sm font-semibold text-white">
                    {user?.firstName || "My Profile"}
                  </span>
                </div>
              </Link>
            )}

            {/* Mobile Navigation */}
            {NavbarLinks.map((link, index) => (
              <div key={index}>
                {link?.title === "Catalog" ? (
                  <div>
                    <button
                      type="button"
                      onClick={() =>
                        setCatalogOpen((prev) => !prev)
                      }
                      className="
                        flex w-full items-center justify-between
                        rounded-lg px-4 py-3 text-sm font-semibold
                        text-[#F7EFE8]
                        hover:bg-[#51463E] hover:text-[#F47721]
                      "
                    >
                      <span>Catalog</span>

                      <MdKeyboardArrowDown
                        size={20}
                        className={`transition-transform ${
                          catalogOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {/* Mobile Courses */}
                    {catalogOpen && (
                      <div className="mt-1 rounded-lg bg-[#352D27] p-2">
                        {subLinks.length > 0 ? (
                          subLinks.map((subLink, i) => {
                            const courseName = subLink?.courseName;

                            if (
                              typeof courseName !== "string" ||
                              courseName.trim() === ""
                            ) {
                              return null;
                            }

                            return (
                              <Link
                                key={subLink?._id || i}
                                to={getCoursePath(courseName)}
                                onClick={() => {
                                  setCatalogOpen(false);
                                  setMobileMenu(false);
                                }}
                                className="
                                  flex items-center gap-3
                                  rounded-lg px-3 py-2.5
                                  text-sm text-[#E8DED5]
                                  hover:bg-[#51463E]
                                  hover:text-[#F47721]
                                "
                              >
                                <span className="
                                  h-1.5 w-1.5 rounded-full bg-[#F47721]
                                " />
                                <span>{courseName}</span>
                              </Link>
                            );
                          })
                        ) : (
                          <p className="
                            px-3 py-3 text-center text-sm
                            text-[#B9A99C]
                          ">
                            No Courses Found
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    to={link?.path || "/"}
                    className={`
                      block rounded-lg px-4 py-3
                      text-sm font-semibold transition-all duration-200
                      ${
                        matchRoute(link?.path)
                          ? "bg-[#F47721] text-white"
                          : "text-[#F7EFE8] hover:bg-[#51463E] hover:text-[#F47721]"
                      }
                    `}
                  >
                    {link?.title}
                  </Link>
                )}
              </div>
            ))}

            {/* Mobile Login / Signup */}
            {token === null && (
              <div className="
                mt-3 grid grid-cols-2 gap-3
                border-t border-[#51463E] pt-4
              ">
                <Link to="/login">
                  <button
                    type="button"
                    className="
                      w-full rounded-lg border border-[#75665B]
                      bg-[#352D27] px-4 py-2.5
                      text-sm font-semibold text-white
                      hover:border-[#F47721] hover:text-[#F47721]
                    "
                  >
                    Log in
                  </button>
                </Link>

                <Link to="/signup">
                  <button
                    type="button"
                    className="
                      w-full rounded-lg bg-[#F47721]
                      px-4 py-2.5 text-sm font-semibold
                      text-white hover:bg-[#E56513]
                    "
                  >
                    Sign Up
                  </button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
