
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/pagination";

import {
  FreeMode,
  Navigation,
  Pagination,
} from "swiper/modules";

import Course_Card from "./Course_Card";

const CourseSlider = ({ Courses = [] }) => {
  return (
    <div className="w-full">
      {Courses.length > 0 ? (
        <Swiper
          slidesPerView={1}
          spaceBetween={16}
          loop={Courses.length > 3}
          freeMode={true}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          modules={[FreeMode, Navigation, Pagination]}
          breakpoints={{
            480: {
              slidesPerView: 1.2,
              spaceBetween: 16,
            },
            640: {
              slidesPerView: 2,
              spaceBetween: 20,
            },
            1024: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="course-swiper !pb-12 !px-1"
        >
          {Courses.map((course, index) => (
            <SwiperSlide key={course?._id || index} className="!h-auto">
              <Course_Card
                course={course}
                Height="h-[215px]"
              />
            </SwiperSlide>
          ))}
        </Swiper>
      ) : (
        <div className="
          flex min-h-[150px] items-center justify-center
          rounded-2xl border border-[#51463E]
          bg-[#352D27] px-4
        ">
          <p className="text-center text-lg font-medium text-[#C9BDB2] sm:text-xl">
            No Course Found
          </p>
        </div>
      )}

      <style>
        {`
          .course-swiper .swiper-button-next,
          .course-swiper .swiper-button-prev {
            color: #F47721;
            background: #29231F;
            border: 1px solid #51463E;
            width: 38px;
            height: 38px;
            border-radius: 50%;
          }

          .course-swiper .swiper-button-next::after,
          .course-swiper .swiper-button-prev::after {
            font-size: 15px;
            font-weight: bold;
          }

          .course-swiper .swiper-pagination-bullet {
            background: #B9A99C;
            opacity: 0.5;
          }

          .course-swiper .swiper-pagination-bullet-active {
            background: #F47721;
            opacity: 1;
          }

          @media (max-width: 639px) {
            .course-swiper .swiper-button-next,
            .course-swiper .swiper-button-prev {
              display: none;
            }
          }
        `}
      </style>
    </div>
  );
};

export default CourseSlider;
