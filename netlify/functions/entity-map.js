import OpenAI from "openai";

export async function handler(event, context) {
    try {
        const body = JSON.parse(event.body || "{}");
        const { text } = body;

        if (typeof text !== "string" || !text.trim()) {
            return {
                statusCode: 400,
                body: JSON.stringify({ error: "Invalid input." }),
            };
        }

        const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

        const prompt = `
        Extract key entities and their relationships from the following text. 
        Include people, organizations, technologies, concepts, and locations. 
        Return valid JSON in this format:
        {
        "entities": [
            {
            "name": "",
            "type": "",
            "description": "",
            "relations": [{"target": "", "relation": ""}]
            }
        ]
        }
        Text:
        ${text}
        `;

        const response = await client.chat.completions.create({
            model: "gpt-4o-mini",
            messages: [{ role: "user", content: prompt }],
            response_format: { type: "json_object" },
        });

        return {
            statusCode: 200,
            body: response.choices[0].message.content,
        };
    } catch (err) {
        console.error("Error:", err);
        return {
            statusCode: 500,
            body: JSON.stringify({
                error: "Server error",
                details: err.message,
            }),
        };
    }
}
