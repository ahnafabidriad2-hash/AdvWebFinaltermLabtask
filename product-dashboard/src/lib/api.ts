import axios from "axios";

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000",
});

// Turns any error from a catch block into texts for the screen.
// NestJS sends "message" as one text (404) or as an array of texts (400 validation).
export function getErrorMessages(error: unknown): string[] {
  if (axios.isAxiosError<{ message?: string | string[] }>(error)) {
    const message = error.response?.data?.message;
    if (message) return Array.isArray(message) ? message : [message];
    if (!error.response) return ["Cannot reach the API. Is the backend running on port 4000?"];
  }
  return ["Something went wrong. Please try again."];
}
