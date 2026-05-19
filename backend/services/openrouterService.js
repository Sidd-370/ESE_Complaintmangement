import axios from "axios";

const openrouterAPI = async (
  prompt
) => {
  const key =
    process.env.OPENROUTER_API_KEY ||
    process.env.OPENAI_API_KEY;

  if (!key) {
    throw new Error(
      "Missing OpenRouter/OpenAI API key in environment"
    );
  }

  const response =
    await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model:
          process.env.OPENROUTER_MODEL ||
          "openai/gpt-5.2",
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${key}`,
          "Content-Type": "application/json",
        },
      }
    );

  return response.data.choices[0].message.content;
};

export default openrouterAPI;
