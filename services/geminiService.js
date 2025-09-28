import { GoogleGenAI } from "@google/genai"

const API_KEY = process.env.API_KEY
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set")
}

const ai = new GoogleGenAI({ apiKey: API_KEY })

const parseJsonResponse = text => {
  const jsonRegex = /```json\s*([\s\S]*?)\s*```/
  const match = text.match(jsonRegex)
  if (!match || !match[1]) {
    throw new Error(
      "Could not find a valid JSON object in the AI's response. The response might not be in the expected format."
    )
  }
  try {
    return JSON.parse(match[1])
  } catch (e) {
    console.error("Failed to parse JSON:", match[1])
    throw new Error(
      "Failed to parse the JSON data from the AI. The data format might be invalid."
    )
  }
}

export const getWeatherData = async location => {
  const prompt = `
    Get the current weather and a 5-day forecast for ${location}.
    Respond with ONLY a JSON object inside a markdown code block.
    The JSON object must strictly follow this structure:
    {
      "currentWeather": {
        "location": "City, Country",
        "temperature": number (in Celsius),
        "condition": "e.g., Sunny, Cloudy",
        "humidity": number (percentage),
        "windSpeed": number (in km/h),
        "icon": "One of: Sunny, PartlyCloudy, Cloudy, Rainy, Snowy, Windy, Thunderstorm"
      },
      "forecast": [
        {
          "day": "e.g., Monday",
          "high": number (in Celsius),
          "low": number (in Celsius),
          "condition": "e.g., Scattered Showers",
          "icon": "One of: Sunny, PartlyCloudy, Cloudy, Rainy, Snowy, Windy, Thunderstorm"
        }
      ]
    }
    Ensure the 'icon' value is one of the provided strings.
    For the current weather location, please provide the full city and country name.
    For the forecast, provide the next 5 days starting from tomorrow.
  `

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleSearch: {} }]
      }
    })

    const weather = parseJsonResponse(response.text)

    const rawSources =
      response.candidates?.[0]?.groundingMetadata?.groundingChunks ?? []
    const sources = rawSources
      .filter(s => s.web && s.web.uri && s.web.title)
      .map(s => ({
        uri: s.web.uri,
        title: s.web.title
      }))

    return { weather, sources }
  } catch (error) {
    console.error("Error fetching weather data from Gemini API:", error)
    if (error instanceof Error) {
      throw new Error(`Failed to fetch weather data: ${error.message}`)
    }
    throw new Error("An unknown error occurred while fetching weather data.")
  }
}
