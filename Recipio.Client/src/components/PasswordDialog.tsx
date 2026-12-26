import { useState } from "react";
import type { FormEvent } from "react";
import { API_URL } from "../config/api";
import "./PasswordDialog.css";
export default function PasswordDialog({ onAuthenticated }: { onAuthenticated: () => void }) {
    const [password, setPassword] = useState(""); const [error, setError] = useState(""); const [loading, setLoading] = useState(false);
    async function handleSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setLoading(true); setError(""); try { const response = await fetch(`${API_URL}/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, credentials: "include", body: JSON.stringify({ password }) }); if (response.ok) { setPassword(""); onAuthenticated(); } else if (response.status === 401) { setPassword(""); setError("Das Passwort ist nicht korrekt."); } else setError("Die Anmeldung ist momentan nicht möglich."); } catch { setError("Der Server ist momentan nicht erreichbar."); } finally { setLoading(false); } }
    return <main className="password-screen"><form className="password-dialog" onSubmit={handleSubmit}><h1>Recipio</h1><p>Bitte gib das gemeinsame Passwort ein.</p><label htmlFor="recipio-password">Passwort</label><input id="recipio-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" autoFocus disabled={loading} />{error && <p className="password-error" role="alert">{error}</p>}<button type="submit" disabled={loading || password.length === 0}>{loading ? "Anmeldung läuft ..." : "Anmelden"}</button></form></main>;
}
