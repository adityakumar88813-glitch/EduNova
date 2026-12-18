
import React from "react";
import { useNavigate } from "react-router-dom";
import { HiUsers } from "react-icons/hi";
import { ImTree } from "react-icons/im";

const CourseCard = ({ cardData, currentCard, setCurrentCard }) => {
  const navigate = useNavigate();

  const isActive = currentCard === cardData.heading;

  const handleClick = () => {
    setCurrentCard(cardData.heading);

    // Navigate if courseId is available
    if (cardData?._id) {
      navigate(`/courses/${cardData._id}`);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`
        group h-[300px] w-[360px] cursor-pointer
        overflow-hidden rounded-2xl
        transition-all duration-300
        ${
          isActive
            ? "bg-[#FFF7F0] shadow-[8px_8px_0px_#F47721] -translate-y-1"
            : "border border-[#51463E] bg-[#352D27] hover:-translate-y-1 hover:border-[#F47721]/50 hover:shadow-[0_12px_30px_rgba(41,35,31,0.2)]"
        }
      `}
    >
      {/* Upper Part */}
      <div
        className={`
          flex h-[80%] flex-col justify-between
          border-b-2 border-dashed p-6
          ${
            isActive
              ? "border-[#EEDFD2]"
              : "border-[#51463E]"
          }
        `}
      >
        <div>
          <h2
            className={`
              text-2xl font-bold transition-colors duration-300
              ${
                isActive
                  ? "text-[#29231F]"
                  : "text-[#FFF7F0] group-hover:text-[#FF9A52]"
              }
            `}
          >
            {cardData.heading}
          </h2>

          <p
            className={`
              mt-4 text-base leading-6
              ${
                isActive
                  ? "text-[#756B63]"
                  : "text-[#C9BDB2]"
              }
            `}
          >
            {cardData.description}
          </p>
        </div>
      </div>

      {/* Bottom */}
      <div
        className={`
          flex h-[20%] items-center justify-between
          px-6 text-sm font-medium
          ${
            isActive
              ? "text-[#C45D1B]"
              : "text-[#D6CCC3]"
          }
        `}
      >
        <div className="flex items-center gap-2">
          <HiUsers className="text-lg" />
          <span>{cardData.level}</span>
        </div>

        <div className="flex items-center gap-2">
          <ImTree className="text-lg" />
          <span>{cardData.lessionNumber} Lesson</span>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
