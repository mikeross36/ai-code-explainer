"use server";
import axios from "axios";

const baseUrl = import.meta.env.VITE_API_BASE_URL;

export async function explainCode(prevState: unknown, formData: FormData) {
  try {
    const code = formData.get("code") as string;
    const language = formData.get("language") as string;
    if (!code || !language) {
      return {
        success: false,
        error: "Missing code or language",
      };
    }
    const response = await axios.post(`${baseUrl}/explainer/explain-code`, {
      code,
      language,
    });
    if (!response || !response.data) {
      return {
        success: false,
        error: "No response from server",
      };
    }
    return {
      success: true,
      data: response.data,
    };
  } catch (err) {
    if (err instanceof Error) {
      return {
        success: false,
        error: err.message,
      };
    }
  }
}
