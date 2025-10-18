
import { GoogleGenAI, Modality } from "@google/genai";

const fileToBase64 = (file: string) => file.split(',')[1];

export const generateEdit = async (
  prompt: string,
  originalImage: string, // base64 string with data URL prefix
  maskImage: string      // base64 string with data URL prefix
): Promise<string | null> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const originalImageMimeType = originalImage.substring(originalImage.indexOf(":") + 1, originalImage.indexOf(";"));
  
  const originalImagePart = {
    inlineData: {
      data: fileToBase64(originalImage),
      mimeType: originalImageMimeType,
    },
  };

  const maskImagePart = {
    inlineData: {
      data: fileToBase64(maskImage),
      mimeType: 'image/png', // Masks are generated as PNG
    },
  };

  // Enhanced prompt for clarity to the model
  const textPart = {
    text: `Using the provided mask image (the white area is the selection), edit the original image with the following instruction: "${prompt}"`,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [textPart, originalImagePart, maskImagePart],
      },
      config: {
        responseModalities: [Modality.IMAGE],
      },
    });

    if (response.candidates && response.candidates.length > 0) {
      for (const part of response.candidates[0].content.parts) {
        if (part.inlineData) {
          const base64ImageBytes: string = part.inlineData.data;
          const mimeType = part.inlineData.mimeType;
          const imageUrl = `data:${mimeType};base64,${base64ImageBytes}`;
          return imageUrl;
        }
      }
    }
    return null;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to generate image due to an API error.");
  }
};
