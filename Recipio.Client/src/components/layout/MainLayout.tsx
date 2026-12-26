import "./MainLayout.css"
import { Outlet } from 'react-router-dom';

import Header from './Header';
import BottomNavigation from './BottomNavigation';


function MainLayout({ onLogout }: { onLogout: () => void }){
    return(
        <>
        <div className="app">
            <Header onLogout={onLogout} />

            <main className="app-content">
                <Outlet />
            </main>

            <BottomNavigation />
        </div>
        </>
    )
}

export default MainLayout;
