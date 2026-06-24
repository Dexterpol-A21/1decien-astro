import React from 'react';

const Footer = () => {
    return (
        <footer className="main-footer">
            <div className="footer-content">
                <div className="footer-logo">
                    <img src="/Logo/Logo horizontal.svg" alt="1decien Logo" className="footer-logo-img" />
                    <p className="footer-tagline">
                        Sé del 1% que alcanza su 100%.
                    </p>
                </div>
                
                <div className="footer-links">
                    <div className="footer-column">
                        <h4>Productos</h4>
                        <a href="/#productos">Paquete Total</a>
                        <a href="/#productos">Paquete Control</a>
                        <a href="/#productos">Paquete Potencia</a>
                    </div>
                    <div className="footer-column">
                        <h4>Información</h4>
                        <a href="/protocolos">Protocolo</a>
                        <a href="/comunidad">Comunidad</a>
                        <a href="/comprar">Comprar</a>
                        <a href="/panel">Mi Cuenta</a>
                    </div>
                    <div className="footer-column">
                        <h4>Legal</h4>
                        <a href="/legal/terminos">Términos y Condiciones</a>
                        <a href="/legal/privacidad">Política de Privacidad</a>
                        <a href="/legal/reembolsos">Política de Reembolsos</a>
                    </div>
                </div>

                <div className="footer-social">
                    <a href="#" aria-label="YouTube" className="social-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                        </svg>
                    </a>
                    <a href="#" aria-label="Instagram" className="social-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                        </svg>
                    </a>
                    <a href="#" aria-label="TikTok" className="social-icon">
                        <svg viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.6-1.01v7.02c0 1.31-.27 2.58-.79 3.73-.81 1.77-2.23 3.16-4.01 3.93-1.09.48-2.27.72-3.49.72-1.31 0-2.58-.27-3.73-.79-1.77-.81-3.16-2.23-3.93-4.01-.48-1.09-.72-2.27-.72-3.49 0-1.31.27-2.58.79-3.73.81-1.77 2.23-3.16 4.01-3.93 1.09-.48 2.27-.72 3.49-.72v4.07c-.67 0-1.32.14-1.91.43-.91.43-1.63 1.17-2.03 2.1-.26.59-.39 1.24-.39 1.9 0 .67.14 1.32.43 1.91.43.91 1.17 1.63 2.1 2.03.59.26 1.24.39 1.9.39.67 0 1.32-.14 1.91-.43.91-.43 1.63-1.17 2.03-2.1.26-.59.39-1.24.39-1.9V.02h.01z"/>
                        </svg>
                    </a>
                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; 2025 1decien. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
