
import { useEffect, useState } from "react";
import { VscAdd } from "react-icons/vsc";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import { fetchInstructorCourses } from "../../../services/operations/courseDetailsAPI";
import IconBtn from "../../common/IconBtn";
import CoursesTable from "./InstructorCourses/CoursesTable";

export default function MyCourses() {
  const { token } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const fetchCourses = async () => {
      const result = await fetchInstructorCourses(token);
      if (result) {
        setCourses(result);
      }
    };
    fetchCourses();
  }, []);

  return (
    <div className="w-full min-w-0 pb-12">
      {/* Header */}
      <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#29231F] sm:text-3xl">
            My Courses
          </h1>
          <p className="mt-2 text-sm text-[#756B63]">
            Manage your courses and track their performance.
          </p>
        </div>

        <div className="w-full sm:w-auto">
          <IconBtn
            text="Add Course"
            onclick={() => navigate("/dashboard/add-course")}
            customClasses="w-full justify-center rounded-2xl px-5 py-3 sm:w-auto"
          >
            <VscAdd size={18} />
          </IconBtn>
        </div>
      </div>

      {/* Courses Table */}
      {courses && (
        <div className="w-full min-w-0">
          <CoursesTable courses={courses} setCourses={setCourses} />
        </div>
      )}
    </div>
  );
}
