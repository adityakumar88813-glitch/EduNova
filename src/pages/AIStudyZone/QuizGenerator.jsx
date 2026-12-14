
import React, { useState } from "react";
import axios from "axios";
import { aiEndpoints } from "../../services/apis";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";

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
        <div className="min-h-screen bg-slate-50 px-4 py-8 md:px-8">

            <div className="mx-auto max-w-4xl">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-slate-800">
                        AI Quiz Generator
                    </h1>

                    <p className="mt-2 text-slate-500">
                        Test your knowledge with AI-generated quizzes.
                    </p>
                </div>

                {/* Quiz Settings */}
                <form
                    onSubmit={generateQuiz}
                    className="mb-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                    <div className="mb-5">
                        <label className="mb-2 block font-semibold text-slate-700">
                            Enter your topic
                        </label>

                        <input
                            type="text"
                            value={topic}
                            onChange={(e) => setTopic(e.target.value)}
                            placeholder="Example: Data Structures, DBMS, C++..."
                            className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div>

                    <div className="grid gap-5 md:grid-cols-2">

                        <div>
                            <label className="mb-2 block font-semibold text-slate-700">
                                Difficulty
                            </label>

                            <select
                                value={difficulty}
                                onChange={(e) => setDifficulty(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>
                        </div>

                        <div>
                            <label className="mb-2 block font-semibold text-slate-700">
                                Number of questions
                            </label>

                            <select
                                value={numberOfQuestions}
                                onChange={(e) => setNumberOfQuestions(e.target.value)}
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none"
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
                        className="mt-6 w-full rounded-lg bg-blue-600 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Generating Quiz..." : "Generate Quiz"}
                    </button>
                </form>

                {/* Quiz Result */}
                {questions.length > 0 && (
                    <div>

                        {submitted && (
                            <div className="mb-6 rounded-xl border border-blue-200 bg-blue-50 p-6 text-center">
                                <h2 className="text-2xl font-bold text-slate-800">
                                    Quiz Completed!
                                </h2>

                                <p className="mt-3 text-4xl font-bold text-blue-600">
                                    {score}/{questions.length}
                                </p>

                                <p className="mt-2 text-slate-600">
                                    You scored {Math.round((score / questions.length) * 100)}%
                                </p>
                            </div>
                        )}

                        {questions.map((question, index) => (
                            <div
                                key={index}
                                className="mb-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm"
                            >
                                <h3 className="mb-5 font-semibold text-slate-800">
                                    Q{index + 1}. {question.question}
                                </h3>

                                <div className="space-y-3">
                                    {question.options.map((option, optionIndex) => {
                                        const selected = answers[index] === optionIndex;
                                        const correct = question.correctAnswer === optionIndex;

                                        let optionStyle =
                                            "border-slate-200 hover:border-blue-400";

                                        if (selected && !submitted) {
                                            optionStyle = "border-blue-500 bg-blue-50";
                                        }

                                        if (submitted && correct) {
                                            optionStyle = "border-green-500 bg-green-50 text-green-800";
                                        } else if (submitted && selected && !correct) {
                                            optionStyle = "border-red-500 bg-red-50 text-red-800";
                                        }

                                        return (
                                            <button
                                                type="button"
                                                key={optionIndex}
                                                disabled={submitted}
                                                onClick={() => handleAnswer(index, optionIndex)}
                                                className={`w-full rounded-lg border p-3 text-left transition ${optionStyle}`}
                                            >
                                                <span className="mr-3 font-semibold">
                                                    {String.fromCharCode(65 + optionIndex)}.
                                                </span>
                                                {option}
                                            </button>
                                        );
                                    })}
                                </div>

                                {submitted && (
                                    <div className="mt-5 rounded-lg bg-slate-50 p-4">
                                        <p className="font-semibold text-green-700">
                                            Correct Answer:{" "}
                                            {String.fromCharCode(65 + question.correctAnswer)}
                                        </p>

                                        <p className="mt-2 text-sm leading-6 text-slate-600">
                                            {question.explanation}
                                        </p>
                                    </div>
                                )}
                            </div>
                        ))}

                        {!submitted ? (
                            <button
                                onClick={submitQuiz}
                                className="w-full rounded-lg bg-green-600 py-3 font-semibold text-white hover:bg-green-700"
                            >
                                Submit Quiz
                            </button>
                        ) : (
                            <button
                                onClick={resetQuiz}
                                className="w-full rounded-lg bg-blue-600 py-3 font-semibold text-white hover:bg-blue-700"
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
