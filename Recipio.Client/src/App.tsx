import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import MainLayout from './components/layout/MainLayout';
import PasswordDialog from './components/PasswordDialog';
import { API_URL } from './config/api';
import { unauthorizedEvent } from './services/ApiClient';
import Recipes from './pages/Recipes.tsx';
import ShoppingList from './pages/ShoppingList';
import NewEntry from './pages/NewEntry';
function App() {
    const [authState, setAuthState] = useState<'checking' | 'authenticated' | 'unauthenticated'>('checking');
    useEffect(() => { let active = true; fetch(`${API_URL}/auth/status`, { credentials: 'include' }).then(r => { if (active) setAuthState(r.ok ? 'authenticated' : 'unauthenticated'); }).catch(() => { if (active) setAuthState('unauthenticated'); }); const handleUnauthorized = () => setAuthState('unauthenticated'); window.addEventListener(unauthorizedEvent, handleUnauthorized); return () => { active = false; window.removeEventListener(unauthorizedEvent, handleUnauthorized); }; }, []);
    async function logout() { try { await fetch(`${API_URL}/auth/logout`, { method: 'POST', credentials: 'include' }); } finally { setAuthState('unauthenticated'); } }
    if (authState === 'checking') return <div className="auth-loading">Laden ...</div>;
    if (authState === 'unauthenticated') return <PasswordDialog onAuthenticated={() => setAuthState('authenticated')} />;
    return <Routes><Route element={<MainLayout onLogout={logout} />}><Route path="/" element={<Navigate to="/recipes" replace />} /><Route path="/recipes" element={<Recipes />} /><Route path="/shoppinglist" element={<ShoppingList />} /><Route path="/newentry" element={<NewEntry />} /></Route></Routes>;
}
export default App;
