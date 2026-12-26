import { API_URL } from "../config/api";
export const unauthorizedEvent = "recipio:unauthorized";
export async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
    const response = await fetch(`${API_URL}${path}`, { ...init, credentials: "include" });
    if (response.status === 401) window.dispatchEvent(new Event(unauthorizedEvent));
    return response;
}
