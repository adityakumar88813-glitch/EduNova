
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



exports.generateNotesFromText = async (pdfText) => {
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are EduNova AI, an expert study notes generator.

Your task is to convert PDF content into clear and useful study notes.

Follow these rules:
1. Use simple English.
2. Create meaningful topic-wise headings.
3. Explain important concepts clearly.
4. Include important definitions and formulas.
5. Use bullet points for key information.
6. Include examples only when supported by the PDF.
7. Highlight important terms.
8. Do not add unrelated information.
9. Do not invent facts.
10. Keep the notes organized for exam revision.`
            },
            {
                role: "user",
                content: `Generate study notes from this PDF content:\n\n${pdfText}`
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.3,
        max_tokens: 4000
    });

    return completion.choices[0].message.content;
};




exports.generateQuizFromTopic = async (topic, difficulty, numberOfQuestions) => {
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are EduNova AI, an expert quiz generator.

Generate educational multiple-choice questions.

Rules:
1. Generate exactly the requested number of questions.
2. Each question must have exactly 4 options.
3. Only one option must be correct.
4. Include a clear explanation for each answer.
5. Follow the requested difficulty.
6. Avoid repeated questions.
7. Return ONLY valid JSON in this format:

{
  "questions": [
    {
      "question": "Question text",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explanation of the correct answer"
    }
  ]
}

correctAnswer must be the zero-based index of the correct option.`
            },
            {
                role: "user",
                content: `Topic: ${topic}
Difficulty: ${difficulty}
Number of questions: ${numberOfQuestions}`
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 4000,
        response_format: { type: "json_object" }
    });

    return JSON.parse(completion.choices[0].message.content);
};



exports.generateStudyPlan = async (
    subjects,
    examDate,
    dailyHours
) => {
    const completion = await groq.chat.completions.create({
        messages: [
            {
                role: "system",
                content: `You are EduNova AI, an expert study planner.

Create a practical and balanced study timetable for students.

Rules:
1. Create a day-wise study plan until the exam date.
2. Distribute time across all given subjects.
3. Give more time to high-priority subjects.
4. Include revision and practice sessions.
5. Never exceed the student's daily available study hours.
6. Include breaks in the schedule.
7. Keep the plan realistic.
8. Return ONLY valid JSON in this format:

{
  "plan": [
    {
      "day": 1,
      "date": "2026-12-15",
      "tasks": [
        {
          "subject": "DBMS",
          "topic": "Introduction to DBMS",
          "duration": 60,
          "type": "Learning"
        }
      ],
      "totalStudyMinutes": 60
    }
  ],
  "tips": [
    "Revise important topics regularly."
  ]
}

Duration must be in minutes.
Types can be Learning, Practice or Revision.`
            },
            {
                role: "user",
                content: `Subjects and priorities:
${JSON.stringify(subjects)}

Exam date: ${examDate}
Daily available study hours: ${dailyHours}

Create my complete study plan.`
            }
        ],
        model: "openai/gpt-oss-120b",
        temperature: 0.4,
        max_tokens: 6000,
        response_format: {
            type: "json_object"
        }
    });

    return JSON.parse(completion.choices[0].message.content);
};
