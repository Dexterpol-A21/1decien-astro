import React, { useState, useEffect } from 'react';
// import { supabase } from '../lib/supabase.js'; // Backend removed for portfolio demo

export default function PanelDashboard() {
    const [user, setUser] = useState(null);
    const [userName, setUserName] = useState('');
    const [userInitials, setUserInitials] = useState('');
    const [userEmail, setUserEmail] = useState('');
    const [userPhone, setUserPhone] = useState('');
    const [shippingAddress, setShippingAddress] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const checkUser = () => {
            // MOCK USER CHECK
            const storedUser = localStorage.getItem('fakeUser');
            
            if (!storedUser) {
                // No user logged in, redirect to home
                window.location.href = '/';
                return;
            }
            
            const parsedUser = JSON.parse(storedUser);
            setUser(parsedUser);
            
            // Mock profile data
            const fullName = parsedUser.full_name || parsedUser.email?.split('@')[0] || 'Usuario';
            setUserName(fullName);
            setUserEmail(parsedUser.email || '');
            setUserPhone('55 1234 5678'); // Mock phone
            setShippingAddress('Calle Falsa 123, CDMX'); // Mock address
            
            // Generate initials
            const nameParts = fullName.split(' ');
            const initials = nameParts.length >= 2 
                ? `${nameParts[0][0]}${nameParts[1][0]}`.toUpperCase()
                : fullName.substring(0, 2).toUpperCase();
            setUserInitials(initials);
            
            setLoading(false);
        };
        
        checkUser();

        // Listen for storage changes (logout from other tab/component)
        const handleStorageChange = () => {
             const storedUser = localStorage.getItem('fakeUser');
             if (!storedUser) {
                 window.location.href = '/';
             }
        };
        window.addEventListener('storage', handleStorageChange);

        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleLogout = async () => {
        localStorage.removeItem('fakeUser');
        window.dispatchEvent(new Event('storage'));
        window.location.href = '/';
    };

    // Get first name for greeting
    const firstName = userName.split(' ')[0];
    
    // Rotating greetings based on day
    const greetings = [
        `¡Hola de nuevo, ${firstName}!`,
        `¡Qué gusto verte, ${firstName}!`,
        `¡Bienvenido, ${firstName}!`,
        `¿Cómo estás, ${firstName}?`,
        `¡Hey, ${firstName}!`,
    ];
    const greeting = greetings[Math.floor(Date.now() / 86400000) % greetings.length];

    if (loading) {
        return (
            <div className="panel-loading">
                <div className="loading-spinner"></div>
                <p>Cargando tu panel...</p>
            </div>
        );
    }

    return (
        <>
            {/* User Profile Section - for sidebar */}
            <div className="user-profile" id="user-profile-data">
                <div className="avatar-circle">
                    <span>{userInitials}</span>
                </div>
                <div className="user-info">
                    <h3>{userName}</h3>
                    <span className="user-status">Miembro Activo</span>
                </div>
                <img src="/Logo/Logo horizontal.svg" alt="1decien" className="logo-mobile-sidebar" />
            </div>
            
            {/* Navigation */}
            <nav className="panel-nav">
                <a href="#" className="panel-link active" data-target="section-resumen">
                    <span className="material-symbols-outlined">dashboard</span>
                    <span className="link-text">Resumen</span>
                </a>
                <a href="#" className="panel-link" data-target="section-pedidos">
                    <span className="material-symbols-outlined">inventory_2</span>
                    <span className="link-text">Mis Pedidos</span>
                </a>
                <a href="#" className="panel-link" data-target="section-protocolo">
                    <span className="material-symbols-outlined">school</span>
                    <span className="link-text">Mi Protocolo</span>
                </a>
                <a href="#" className="panel-link" data-target="section-configuracion">
                    <span className="material-symbols-outlined">settings</span>
                    <span className="link-text">Configuración</span>
                </a>
                <button onClick={handleLogout} className="panel-link logout">
                    <span className="material-symbols-outlined">logout</span>
                    <span className="link-text">Cerrar Sesión</span>
                </button>
            </nav>

            {/* Hidden data for other sections to use */}
            <script 
                type="application/json" 
                id="user-data"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify({
                        greeting,
                        firstName,
                        fullName: userName,
                        email: userEmail,
                        phone: userPhone,
                        shippingAddress,
                        initials: userInitials
                    })
                }}
            />
        </>
    );
}
