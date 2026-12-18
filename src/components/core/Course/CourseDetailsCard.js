
import React from "react";
import copy from "copy-to-clipboard";
import { toast } from "react-hot-toast";
import { BsFillCaretRightFill, BsLightningChargeFill } from "react-icons/bs";
import { FaShareSquare, FaShoppingCart } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { addToCart } from "../../../slices/cartSlice";
import { ACCOUNT_TYPE } from "../../../utils/constants";

function CourseDetailsCard({
  course,
  setConfirmationModal,
  handleBuyCourse,
}) {
  const { user } = useSelector((state) => state.profile);
  const { token } = useSelector((state) => state.auth);

  const navigate = useNavigate();
  const dispatch = useDispatch();

  if (!course) {
    return null;
  }

  const {
    thumbnail: ThumbnailImage,
    price: CurrentPrice,
    courseName,
    studentsEnrolled = [],
    instructions = [],
  } = course;

  const isEnrolled =
    user && studentsEnrolled.includes(user?._id);

  // Share course
  const handleShare = () => {
    copy(window.location.href);
    toast.success("Link copied to clipboard");
  };

  // Add course to cart
  const handleAddToCart = () => {
    if (
      user &&
      user?.accountType === ACCOUNT_TYPE.INSTRUCTOR
    ) {
      toast.error(
        "You are an Instructor. You can't buy a course."
      );
      return;
    }

    if (token) {
      dispatch(addToCart(course));
      toast.success("Course added to cart");
      return;
    }

    setConfirmationModal({
      text1: "You are not logged in!",
      text2: "Please login to add this course to cart.",
      btn1Text: "Login",
      btn2Text: "Cancel",
      btn1Handler: () => navigate("/login"),
      btn2Handler: () => setConfirmationModal(null),
    });
  };

  // Buy course
  const handleBuy = () => {
    if (isEnrolled) {
      navigate("/dashboard/enrolled-courses");
      return;
    }

    handleBuyCourse();
  };

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-[#51463E] bg-[#352D27] shadow-xl">

      {/* Course Image */}
      <div className="relative overflow-hidden bg-[#29231F]">
        <img
          src={ThumbnailImage}
          alt={courseName || "Course thumbnail"}
          className="h-[210px] w-full object-cover transition-transform duration-300 hover:scale-105 sm:h-[230px]"
        />

        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#29231F] to-transparent" />
      </div>

      {/* Card Content */}
      <div className="p-4 sm:p-5">

        {/* Price */}
        <div className="mb-6">
          <p className="text-sm font-medium text-[#B9A99C]">
            Course Price
          </p>

          <p className="mt-1 text-3xl font-bold text-[#FFF7F0]">
            Rs. {CurrentPrice}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3">

          {/* Buy Now */}
          <button
            type="button"
            onClick={handleBuy}
            className="group flex w-full items-center justify-center gap-2 rounded-xl bg-[#F47721] px-5 py-3.5 text-base font-bold text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#E56513] hover:shadow-xl active:translate-y-0"
          >
            <BsLightningChargeFill />

            <span>
              {isEnrolled ? "Go To Course" : "Buy Now"}
            </span>

            <span className="text-lg transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </button>

          {/* Add To Cart */}
          {!isEnrolled && (
            <button
              type="button"
              onClick={handleAddToCart}
              className="group flex w-full items-center justify-center gap-2 rounded-xl border border-[#F47721] bg-[#29231F] px-5 py-3.5 text-base font-semibold text-[#FFF7F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#40362F] hover:text-[#FF9A52] active:translate-y-0"
            >
              <FaShoppingCart className="transition-transform duration-200 group-hover:scale-110" />

              <span>Add to Cart</span>
            </button>
          )}

        </div>

        {/* Money Back Guarantee */}
        <div className="mt-5 flex items-center justify-center gap-2 rounded-xl border border-[#51463E] bg-[#29231F] px-3 py-3">
          <span className="text-lg">🛡️</span>

          <p className="text-center text-xs font-medium text-[#E8DCD2] sm:text-sm">
            30-Day Money-Back Guarantee
          </p>
        </div>

        {/* Course Includes */}
        <div className="mt-6 border-t border-[#51463E] pt-6">

          <h3 className="text-lg font-semibold text-[#FFF7F0] sm:text-xl">
            This Course Includes
          </h3>

          <div className="mt-5 flex flex-col gap-4">

            {instructions.length > 0 ? (
              instructions.map((item, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3"
                >
                  <div className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F47721]/10">
                    <BsFillCaretRightFill className="text-xs text-[#FF9A52]" />
                  </div>

                  <p className="text-sm leading-6 text-[#D6CCC3]">
                    {item}
                  </p>
                </div>
              ))
            ) : (
              <>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F47721]/10">
                    <BsFillCaretRightFill className="text-xs text-[#FF9A52]" />
                  </div>

                  <p className="text-sm text-[#D6CCC3]">
                    Lifetime access to course
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F47721]/10">
                    <BsFillCaretRightFill className="text-xs text-[#FF9A52]" />
                  </div>

                  <p className="text-sm text-[#D6CCC3]">
                    Learn at your own pace
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-[#F47721]/10">
                    <BsFillCaretRightFill className="text-xs text-[#FF9A52]" />
                  </div>

                  <p className="text-sm text-[#D6CCC3]">
                    Certificate after completion
                  </p>
                </div>
              </>
            )}

          </div>
        </div>

        {/* Share */}
        <div className="mt-6 border-t border-[#51463E] pt-5">

          <button
            type="button"
            onClick={handleShare}
            className="mx-auto flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-[#FF9A52] transition-colors duration-200 hover:bg-[#29231F] hover:text-[#F47721]"
          >
            <FaShareSquare size={16} />
            Share this course
          </button>

        </div>

      </div>
    </div>
  );
}

export default CourseDetailsCard;
