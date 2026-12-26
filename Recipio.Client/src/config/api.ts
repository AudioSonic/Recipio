const localApiUrl = "https://localhost:7088/api";
const configuredApiUrl = import.meta.env.VITE_API_URL?.trim();

export const API_URL = (configuredApiUrl || localApiUrl).replace(/\/+$/, "");
