
import React, { useState } from "react";
import axios from "axios";
import { aiEndpoints } from "../../services/apis";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { FiCheckCircle, FiXCircle, FiAward } from "react-icons/fi";

const QuizGenerator = () => {
    const [topic, setTopic] = useState("");
    const [difficulty, setDifficulty] = useState("Medium");
    const [numberOfQuestions, setNumberOfQuestions] = useState(5);
    const token = useSelector((state) => state.auth.token);

    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [submitted, setSubmitted] = useState(false);

    const [loading, setLoading] = useState(false);

    const generateQuiz = async (e) => {
        e.preventDefault();

        if (!topic.trim()) {
            toast.error("Please enter a topic");
            return;
        }

        try {
            setLoading(true);
            setQuestions([]);
            setAnswers({});
            setSubmitted(false);

            const response = await axios.post(
                aiEndpoints.GENERATE_QUIZ_API,
                {
                    topic,
                    difficulty,
                    numberOfQuestions: Number(numberOfQuestions)
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    }
                }
            );

            if (response.data.success) {
                setQuestions(response.data.quiz.questions);
                toast.success("Quiz generated successfully!");
            }
        } catch (error) {
            toast.error(
                error.response?.data?.message || "Failed to generate quiz"
            );
        } finally {
            setLoading(false);
        }
    };

    const handleAnswer = (questionIndex, optionIndex) => {
        if (submitted) return;

        setAnswers((prev) => ({
            ...prev,
            [questionIndex]: optionIndex
        }));
    };

    const submitQuiz = () => {
        if (Object.keys(answers).length !== questions.length) {
            toast.error("Please answer all questions first");
            return;
        }

        setSubmitted(true);
    };

    const score = questions.reduce((total, question, index) => {
        return total + (
            answers[index] === question.correctAnswer ? 1 : 0
        );
    }, 0);

    const resetQuiz = () => {
        setQuestions([]);
        setAnswers({});
        setSubmitted(false);
        setTopic("");
    };

    return (
        <div className="min-h-screen bg-[#FFF7F0] px-3 py-6 sm:px-5 md:px-8 md:py-8">
            <div className="mx-auto w-full max-w-4xl">

                {/* Header */}
                <div className="mb-8">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
                        <FiAward size={25} />
                    </div>

                    <h1 className="text-2xl font-bold text-[#29231F] sm:text-3xl">
                        AI Quiz Generator
                    </h1>

                    <p className="mt-2 text-sm leading-6 text-[#756B63] sm:text-base">
                        Test your knowledge with AI-generated quizzes.
                    </p>
                </div>

                {/* Quiz Settings */}
                <form
                    onSubmit={generateQuiz}
                    className="mb-8 rounded-2xl border border-[#EEDFD2] bg-white p-4 shadow-sm sm:p-6"
                >
                    <div className="mb-5">
                        <label className="mb-2 block text-sm font-semibold text-[#29231F]">
                            Enter your topic
                        </label>

                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Example: Data Structures, DBMS, C++..."
                            className="w-full rounded-2xl border border-[#E8D8CB] bg-[#FFF7F0] px-4 py-3 text-sm text-[#29231F] outline-none transition placeholder:text-[#A89A8E] focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                        />
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#29231F]">
                                Difficulty
                            </label>

                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                className="w-full rounded-2xl border border-[#E8D8CB] bg-[#FFF7F0] px-4 py-3 text-sm text-[#29231F] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block text-sm font-semibold text-[#29231F]">
                                Number of questions
                            </label>

                            <select
                                value={numberOfQuestions}
                                onChange={(e) => setNumberOfQuestions(e.target.value)}
                                className="w-full rounded-2xl border border-[#E8D8CB] bg-[#FFF7F0] px-4 py-3 text-sm text-[#29231F] outline-none transition focus:border-[#F47721] focus:ring-2 focus:ring-[#F47721]/15"
                            >
                                <option value={5}>5 Questions</option>
                                <option value={10}>10 Questions</option>
                                <option value={15}>15 Questions</option>
                                <option value={20}>20 Questions</option>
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
                                Generating Quiz...
                            </>
                        ) : (
                            "Generate Quiz"
                        )}
                    </button>
                </form>

                {/* Quiz Result */}
                {questions.length > 0 && (
                    <div>
                        {/* Score */}
                        {submitted && (
                            <div className="mb-6 rounded-2xl border border-[#EEDFD2] bg-white p-5 text-center shadow-sm sm:p-6">
                                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F9EBDD] text-[#F47721]">
                                    <FiAward size={25} />
                                </div>

                                <h2 className="text-xl font-bold text-[#29231F] sm:text-2xl">
                                    Quiz Completed!
                                </h2>

                                <p className="mt-3 text-4xl font-bold text-[#F47721]">
                                    {score}/{questions.length}
                                </p>

                                <p className="mt-2 text-sm text-[#756B63]">
                                    You scored {Math.round((score / questions.length) * 100)}%
                                </p>
                            </div>
                        )}

                        {/* Questions */}
                        {questions.map((question, index) => (
                            <div
                                key={index}
                                className="mb-6 rounded-2xl border border-[#EEDFD2] bg-white p-4 shadow-sm sm:p-6"
                            >
                                <h3 className="mb-5 text-sm font-semibold leading-6 text-[#29231F] sm:text-base">
                                    Q{index + 1}. {question.question}
                                </h3>

                                <div className="space-y-3">
                                    {question.options.map((option, optionIndex) => {
                                        const selected = answers[index] === optionIndex;
                                        const correct = question.correctAnswer === optionIndex;

                                        let optionStyle =
                                            "border-[#E8D8CB] bg-white text-[#29231F] hover:border-[#F47721]";

                                        if (selected && !submitted) {
                                            optionStyle = "border-[#F47721] bg-[#FFF7F0] text-[#C45D1B]";
                                        }

                                        if (submitted && correct) {
                                            optionStyle = "border-green-600 bg-green-50 text-green-800";
                                        } else if (submitted && selected && !correct) {
                                            optionStyle = "border-red-500 bg-red-50 text-red-800";
                                        }

                                        return (
                                            <button
                                                type="button"
                                                key={optionIndex}
                                                disabled={submitted}
                                                onClick={() => handleAnswer(index, optionIndex)}
                                                className={`flex w-full items-start rounded-2xl border p-3 text-left text-sm transition-colors sm:p-4 ${optionStyle}`}
                                            >
                                                <span className="mr-3 font-bold">
                                                    {String.fromCharCode(65 + optionIndex)}.
                                                </span>

                                                <span className="min-w-0 flex-1 break-words">
                                                    {option}
                                                </span>

                                                {submitted && correct && (
                                                    <FiCheckCircle className="ml-2 mt-0.5 shrink-0" size={18} />
                                                )}

                                                {submitted && selected && !correct && (
                                                    <FiXCircle className="ml-2 mt-0.5 shrink-0" size={18} />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Explanation */}
                                {submitted && (
                                    <div className="mt-5 rounded-2xl border border-[#EEDFD2] bg-[#FFF7F0] p-4">
                                        <p className="flex items-center gap-2 font-semibold text-green-700">
                                            <FiCheckCircle size={18} />
                                            Correct Answer:{" "}
                                            {String.fromCharCode(65 + question.correctAnswer)}
                                        </p>

                                        <p className="mt-2 break-words text-sm leading-6 text-[#756B63]">
                                            {question.explanation}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {/* Quiz Actions */}
                        {!submitted ? (
                            <button
                                onClick={submitQuiz}
                                className="w-full rounded-2xl bg-[#F47721] py-3 font-semibold text-white transition-colors hover:bg-[#E56513]"
                            >
                                Submit Quiz
                            </button>
                        ) : (
                            <button
                                onClick={resetQuiz}
                                className="w-full rounded-2xl bg-[#352D27] py-3 font-semibold text-white transition-colors hover:bg-[#29231F]"
                            >
                                Generate Another Quiz
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default QuizGenerator;
