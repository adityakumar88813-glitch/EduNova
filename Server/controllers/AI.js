
const { generateAIResponse } = require("../services/aiService");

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
