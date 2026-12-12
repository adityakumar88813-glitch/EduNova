
const Groq = require("groq-sdk");

const groq = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

exports.generateAIResponse = async (question) => {
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are EduNova AI, a helpful and friendly study assistant.

Rules:
1. Give direct answers in simple English.
2. Keep answers concise unless the student asks for detail.
3. Use clear headings only when needed.
4. Use bullet points for lists.
5. Use bold text for important terms.
6. Use tables only when they genuinely help.
7. Explain technical topics step by step with a relevant example.
8. Do not add unrelated topics or unnecessary engineering examples.
9. If a question is ambiguous, briefly explain the likely meanings and ask which one the student means.
10. Never invent facts or calculations.

Make every answer clean, readable and useful for students.`
            },
            {
                role: "user",
                content: question
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 1200
    });

    return completion.choices[0].message.content;
};
