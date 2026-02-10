const axios = require("axios");

async function askAI(question) {

    try {

        const response = await axios.post(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${process.env.GEMINI_KEY}`,
            {
                contents: [
                    {
                        parts: [{ text: question }]
                    }
                ]
            }
        );

        const text =
            response.data.candidates[0].content.parts[0].text;

        return text.split(" ")[0];

    } catch (err) {

        console.log(err.response?.data);

        throw new Error("AI API Error");
    }
}

module.exports = { askAI };
