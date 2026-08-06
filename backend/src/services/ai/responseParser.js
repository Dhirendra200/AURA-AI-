export const parseAIResponse = (responseText) => {

    try {

        const cleaned = responseText
            .replace(/```json/g, "")
            .replace(/```/g, "")
            .trim();

        return JSON.parse(cleaned);

    } catch (error) {

        console.error("Invalid JSON");
        console.log(responseText);

        throw new Error("Gemini returned invalid JSON.");

    }

};