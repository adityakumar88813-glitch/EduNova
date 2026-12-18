
import React, { useState } from "react";
import axios from "axios";
import { aiEndpoints } from "../../services/apis";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import {
    FiCalendar,
    FiClock,
    FiPlus,
    FiX,
    FiCheckCircle,
    FiBookOpen,
    FiTarget,
} from "react-icons/fi";

const StudyPlanner = () => {
    const [subjects, setSubjects] = useState([
        { name: "", priority: "Medium" }
    ]);

    const [examDate, setExamDate] = useState("");
    const [dailyHours, setDailyHours] = useState(4);
    const token = useSelector((state) => state.auth.token);
    const [studyPlan, setStudyPlan] = useState(null);
    const [completedTasks, setCompletedTasks] = useState({});
    const [loading, setLoading] = useState(false);

    const today = new Date();
    const minDate = [
        today.getFullYear(),
        String(today.getMonth() + 1).padStart(2, "0"),
        String(today.getDate()).padStart(2, "0")
    ].join("-");

    const updateSubject = (index, field, value) => {
        setSubjects((prev) =>
            prev.map((subject, i) =>
                i === index ? { ...subject, [field]: value } : subject
            )
        );
    };

    const addSubject = () => {
        if (subjects.length >= 10) {
            toast.error("Maximum 10 subjects allowed");
            return;
        }

        setSubjects((prev) => [
            ...prev,
            { name: "", priority: "Medium" }
        ]);
    };

    const removeSubject = (index) => {
        if (subjects.length === 1) {
            toast.error("At least one subject is required");
            return;
        }

        setSubjects((prev) =>
            prev.filter((_, i) => i !== index)
        );
    };

    const generatePlan = async (e) => {
        e.preventDefault();

        const validSubjects = subjects
            .map((subject) => ({
                name: subject.name.trim(),
                priority: subject.priority
            }))
            .filter((subject) => subject.name);

        if (validSubjects.length === 0) {
            toast.error("Please enter at least one subject");
            return;
        }

        if (!examDate || examDate <= minDate) {
            toast.error("Please select a future exam date");
            return;
        }

        try {
            setLoading(true);
            setStudyPlan(null);
            setCompletedTasks({});

            const response = await axios.post(
                aiEndpoints.STUDY_PLAN_API,
                {
                    subjects: validSubjects,
                    examDate,
                    dailyHours: Number(dailyHours)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            );

            if (response.data.success) {
                setStudyPlan(response.data.studyPlan);
                toast.success("Your study plan is ready!");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Failed to generate study plan"
            );
        } finally {
            setLoading(false);
        }
    };

    const toggleTask = (dayIndex, taskIndex) => {
        const key = `${dayIndex}-${taskIndex}`;

        setCompletedTasks((prev) => ({
            ...prev,
            [key]: !prev[key]
        }));
    };

    const allTasks = studyPlan?.plan?.reduce(
        (total, day) => total + (day.tasks?.length || 0),
        0
    ) || 0;

    const completedCount = Object.values(completedTasks)
        .filter(Boolean).length;

    const progress = allTasks
        ? Math.round((completedCount / allTasks) * 100)
        : 0;

    const resetPlanner = () => {
        setStudyPlan(null);
        setCompletedTasks({});
    };

    return (
        <div className="min-h-screen bg-[#FFF7F0] p-3 sm:p-5 md:p-8">
            <div className="mx-auto w-full max-w-5xl">

                {/* Header */}
                <div className="mb-8">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
                        <FiCalendar size={25} />
                    </div>

                    <h1 className="text-2xl font-bold text-[#29231F] sm:text-3xl">
                        AI Study Planner
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-[#756B63] sm:text-base">
                        Create a personalised study schedule with AI.
                    </p>
                </div>

                {/* Input Form */}
                <form
                    onSubmit={generatePlan}
                    className="rounded-2xl border border-[#EEDFD2] bg-white p-4 shadow-sm sm:p-6"
                >
                    <div className="mb-6 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
                            <FiBookOpen size={20} />
                        </div>

                        <h2 className="text-lg font-bold text-[#29231F] sm:text-xl">
                            Plan Your Preparation
                        </h2>
                    </div>

                    {/* Subjects */}
                    <div className="mb-6">
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                            <label className="font-semibold text-[#29231F]">
                                Your Subjects
                            </label>

                            <button
                                type="button"
                                onClick={addSubject}
                                className="flex items-center gap-2 text-sm font-semibold text-[#F47721] transition-colors hover:text-[#C45D1B]"
                            >
                                <FiPlus size={17} />
                                Add Subject
                            </button>
                        </div>

                        <div className="space-y-3">
                            {subjects.map((subject, index) => (
                                <div
                                    key={index}
                                    className="flex flex-col gap-3 rounded-2xl border border-[#EEDFD2] bg-[#FFF7F0] p-3 sm:flex-row sm:items-center"
                                >
                                    <input
                                        type="text"
                                        value={subject.name}
                                        onChange={(e) =>
                                            updateSubject(
                                                index,
                                                "name",
                                                e.target.value
                                            )
                                        }
                                        placeholder={`Subject ${index + 1}, e.g. DBMS`}
                                        className="min-w-0 flex-1 rounded-2xl border border-[#E8D8CB] bg-white px-4 py-3 text-sm text-[#29231F] outline-none transition placeholder:text-[#A89A8E] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                                    />

                                    <select
                                        value={subject.priority}
                                        onChange={(e) =>
                                            updateSubject(
                                                index,
                                                "priority",
                                                e.target.value
                                            )
                                        }
                                        className="w-full rounded-2xl border border-[#E8D8CB] bg-white px-3 py-3 text-sm text-[#29231F] outline-none transition focus:border-[#F47721] sm:w-auto"
                                    >
                                        <option value="High">High Priority</option>
                                        <option value="Medium">Medium Priority</option>
                                        <option value="Low">Low Priority</option>
                                    </select>

                                    <button
                                        type="button"
                                        onClick={() => removeSubject(index)}
                                        className="flex items-center justify-center gap-2 rounded-2xl border border-red-200 bg-white px-4 py-3 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 sm:w-auto"
                                    >
                                        <FiX size={16} />
                                        Remove
                                    </button>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Exam Details */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#29231F]">
                                <FiCalendar className="text-[#F47721]" />
                                Exam Date
                            </label>

                            <input
                                type="date"
                                min={minDate}
                                value={examDate}
                                onChange={(e) => setExamDate(e.target.value)}
                                className="w-full rounded-2xl border border-[#E8D8CB] bg-[#FFF7F0] px-4 py-3 text-sm text-[#29231F] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                            />
                        </div>

                        <div>
                            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#29231F]">
                                <FiClock className="text-[#F47721]" />
                                Daily Study Hours
                            </label>

                            <select
                                value={dailyHours}
                                onChange={(e) => setDailyHours(e.target.value)}
                                className="w-full rounded-2xl border border-[#E8D8CB] bg-[#FFF7F0] px-4 py-3 text-sm text-[#29231F] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                            >
                                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(
                                    (hour) => (
                                        <option key={hour} value={hour}>
                                            {hour} {hour === 1 ? "Hour" : "Hours"}
                                        </option>
                                    )
                                )}
                            </select>
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F47721] py-3 font-semibold text-white transition-colors hover:bg-[#E56513] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? (
                            <>
                                <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                                Creating Your Study Plan...
                            </>
                        ) : (
                            "Generate Study Plan"
                        )}
                    </button>
                </form>

                {/* Generated Plan */}
                {studyPlan && (
                    <div className="mt-8">

                        {/* Progress */}
                        <div className="mb-6 rounded-2xl border border-[#EEDFD2] bg-white p-4 shadow-sm sm:p-6">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h2 className="text-lg font-bold text-[#29231F] sm:text-xl">
                                        Your Study Schedule
                                    </h2>

                                    <p className="mt-1 text-sm text-[#756B63]">
                                        {completedCount} of {allTasks} tasks completed
                                    </p>
                                </div>

                                <p className="text-2xl font-bold text-[#F47721]">
                                    {progress}%
                                </p>
                            </div>

                            <div className="mt-4 h-3 overflow-hidden rounded-full bg-[#F9EBDD]">
                                <div
                                    className="h-full rounded-full bg-[#F47721] transition-all"
                                    style={{ width: `${progress}%` }}
                                />
                            </div>
                        </div>

                        {/* Day-wise Tasks */}
                        <div className="space-y-5">
                            {studyPlan.plan.map((day, dayIndex) => (
                                <div
                                    key={dayIndex}
                                    className="rounded-2xl border border-[#EEDFD2] bg-white p-4 shadow-sm sm:p-5"
                                >
                                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                                        <div>
                                            <h3 className="font-bold text-[#29231F]">
                                                Day {day.day}
                                            </h3>

                                            <p className="mt-1 text-sm text-[#756B63]">
                                                {day.date}
                                            </p>
                                        </div>

                                        <span className="flex items-center gap-2 rounded-2xl bg-[#F9EBDD] px-3 py-2 text-sm font-semibold text-[#C45D1B]">
                                            <FiClock size={15} />
                                            {Math.round(
                                                (day.totalStudyMinutes || 0) / 60 * 10
                                            ) / 10} hours
                                        </span>
                                    </div>

                                    <div className="space-y-3">
                                        {(day.tasks || []).map((task, taskIndex) => {
                                            const key = `${dayIndex}-${taskIndex}`;
                                            const done = Boolean(completedTasks[key]);

                                            return (
                                                <div
                                                    key={taskIndex}
                                                    className={`flex items-start gap-3 rounded-2xl border p-3 transition-colors sm:p-4 ${
                                                        done
                                                            ? "border-green-200 bg-green-50"
                                                            : "border-[#EEDFD2] bg-[#FFF7F0]"
                                                    }`}
                                                >
                                                    <input
                                                        type="checkbox"
                                                        checked={done}
                                                        onChange={() =>
                                                            toggleTask(dayIndex, taskIndex)
                                                        }
                                                        className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-[#F47721]"
                                                    />

                                                    <div className="min-w-0 flex-1">
                                                        <p className={`break-words text-sm font-semibold sm:text-base ${
                                                            done
                                                                ? "text-[#756B63] line-through"
                                                                : "text-[#29231F]"
                                                        }`}>
                                                            {task.subject}: {task.topic}
                                                        </p>

                                                        <p className="mt-1 text-sm text-[#756B63]">
                                                            {task.duration} minutes · {task.type}
                                                        </p>
                                                    </div>

                                                    {done && (
                                                        <FiCheckCircle
                                                            className="mt-0.5 shrink-0 text-green-600"
                                                            size={19}
                                                        />
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* AI Tips */}
                        {studyPlan.tips?.length > 0 && (
                            <div className="mt-6 rounded-2xl border border-[#EEDFD2] bg-[#F9EBDD] p-4 sm:p-6">
                                <div className="mb-3 flex items-center gap-2">
                                    <FiTarget className="text-[#F47721]" size={20} />

                                    <h3 className="font-bold text-[#29231F]">
                                        AI Study Tips
                                    </h3>
                                </div>

                                <ul className="list-inside list-disc space-y-2 text-sm leading-6 text-[#756B63]">
                                    {studyPlan.tips.map((tip, index) => (
                                        <li key={index}>{tip}</li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        <button
                            onClick={resetPlanner}
                            className="mt-6 w-full rounded-2xl border border-[#E8D8CB] bg-white py-3 font-semibold text-[#29231F] transition-colors hover:border-[#F47721] hover:bg-[#FFF7F0]"
                        >
                            Create New Study Plan
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default StudyPlanner;
