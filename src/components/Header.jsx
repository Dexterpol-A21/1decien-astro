import React from 'react';
import UserModal from './UserModal';

export default function Header() {
    return (
        <header className="main-header">
            <div className="header-content glass">
                <div className="header-left">
                    <a href="/" className="logo-link" aria-label="Inicio">
                        <div className="logo">
                            <img src="/Logo/Logo horizontal.svg" alt="1decien Logo" className="logo-img" />
                        </div>
                    </a>
                </div>

                <nav className="desktop-nav">
                    <a href="/comunidad" className="nav-link">Comunidad</a>
                    <a href="/comprar" className="nav-cta">COMPRAR AHORA</a>
                    <a href="/protocolos" className="nav-link">Protocolo</a>
                </nav>

                <div className="header-right">
                    <UserModal />
                </div>
            </div>
        </header>
    );
}
