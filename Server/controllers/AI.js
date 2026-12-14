
const {
    generateAIResponse,
    generateNotesFromText,
    generateQuizFromTopic,
    generateStudyPlan

} = require("../services/aiService");

const { PDFParse } = require("pdf-parse");

exports.askDoubt = async (req, res) => {
    try {
        const { question } = req.body;

        if (!question || !question.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter your question"
            });
        }

        const answer = await generateAIResponse(question);

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {
        console.error("AI Controller Error:", error);

        return res.status(500).json({
            success: false,
            message: "AI response generation failed"
        });
    }
};




exports.generatePDFNotes = async (req, res) => {
    let parser;

    try {
        if (!req.file) {
            return res.status(400).json({
                success: false,
                message: "Please upload a PDF file"
            });
        }

        parser = new PDFParse({
            data: req.file.buffer
        });

        const result = await parser.getText();
        const extractedText = result.text?.trim();

        if (!extractedText) {
            return res.status(400).json({
                success: false,
                message: "No readable text found in this PDF"
            });
        }

        if (extractedText.length > 20000) {
            return res.status(400).json({
                success: false,
                message: "PDF is too large. Please upload a shorter PDF (maximum 20,000 extracted characters)."
            });
        }

        const notes = await generateNotesFromText(extractedText);

        return res.status(200).json({
            success: true,
            message: "Notes generated successfully",
            notes
        });

    } catch (error) {
        console.error("PDF NOTES ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to generate notes"
        });

    } finally {
        if (parser) {
            await parser.destroy();
        }
    }
};



exports.generateQuiz = async (req, res) => {
    try {
        const { topic, difficulty, numberOfQuestions } = req.body;

        if (!topic || !topic.trim()) {
            return res.status(400).json({
                success: false,
                message: "Please enter a quiz topic."
            });
        }

        if (!["Easy", "Medium", "Hard"].includes(difficulty)) {
            return res.status(400).json({
                success: false,
                message: "Invalid difficulty level."
            });
        }

        const count = Number(numberOfQuestions);

        if (![5, 10, 15, 20].includes(count)) {
            return res.status(400).json({
                success: false,
                message: "Choose 5, 10, 15 or 20 questions."
            });
        }

        const quiz = await generateQuizFromTopic(
            topic.trim(),
            difficulty,
            count
        );

        if (
            !Array.isArray(quiz.questions) ||
            quiz.questions.length !== count
        ) {
            throw new Error("Invalid quiz generated. Please try again.");
        }

        return res.status(200).json({
            success: true,
            message: "Quiz generated successfully.",
            quiz
        });

    } catch (error) {
        console.error("QUIZ GENERATION ERROR:", error);

        return res.status(500).json({
            success: false,
            message: error.message || "Failed to generate quiz."
        });
    }
};




exports.createStudyPlan = async (req, res) => {
    try {
        const { subjects, examDate, dailyHours } = req.body;

        if (!Array.isArray(subjects) || subjects.length === 0) {
            return res.status(400).json({
                success: false,
                message: "Please enter at least one subject."
            });
        }

        if (subjects.length > 10) {
            return res.status(400).json({
                success: false,
                message: "You can add up to 10 subjects."
            });
        }

        const validSubjects = subjects.every(
            (subject) =>
                subject.name?.trim() &&
                ["High", "Medium", "Low"].includes(subject.priority)
        );

        if (!validSubjects) {
            return res.status(400).json({
                success: false,
                message: "Please check your subject names and priorities."
            });
        }

        const date = new Date(`${examDate}T00:00:00`);
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        if (
            !examDate ||
            Number.isNaN(date.getTime()) ||
            date <= today
        ) {
            return res.status(400).json({
                success: false,
                message: "Please select a future exam date."
            });
        }

        const hours = Number(dailyHours);

        if (!Number.isFinite(hours) || hours < 1 || hours > 12) {
            return res.status(400).json({
                success: false,
                message: "Daily study hours must be between 1 and 12."
            });
        }

        const studyPlan = await generateStudyPlan(
            subjects,
            examDate,
            hours
        );

        if (!Array.isArray(studyPlan.plan) || studyPlan.plan.length === 0) {
            throw new Error("AI could not generate a valid study plan.");
        }

        return res.status(200).json({
            success: true,
            message: "Study plan generated successfully.",
            studyPlan
        });

    } catch (error) {
        console.error("STUDY PLAN ERROR:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to generate study plan. Please try again."
        });
    }
};
