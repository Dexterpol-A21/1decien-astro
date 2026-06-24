import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
// import { supabase } from '../lib/supabase.js'; // Backend removed for portfolio demo

export default function UserModal() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [view, setView] = useState('login'); // 'login' | 'register'
    const [isLoading, setIsLoading] = useState(false);
    const [user, setUser] = useState(null);
    const [userName, setUserName] = useState('');
    
    // Form States
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [isOver18, setIsOver18] = useState(false);
    
    // Error States
    const [fullNameError, setFullNameError] = useState('');
    const [emailError, setEmailError] = useState('');
    const [passwordError, setPasswordError] = useState('');
    const [ageError, setAgeError] = useState('');
    const [generalError, setGeneralError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    useEffect(() => {
        setMounted(true);
        
        // Check if user is already logged in (MOCKED)
        const checkUser = () => {
            const storedUser = localStorage.getItem('fakeUser');
            if (storedUser) {
                const parsedUser = JSON.parse(storedUser);
                setUser(parsedUser);
                setUserName(parsedUser.full_name || parsedUser.email?.split('@')[0] || 'Usuario');
            }
        };
        checkUser();

        // Listen for storage changes to sync state across tabs/components
        const handleStorageChange = () => {
             checkUser();
        };
        window.addEventListener('storage', handleStorageChange);

        return () => {
            setMounted(false);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, []);

    // Reset form when modal closes
    useEffect(() => {
        if (!isOpen) {
            const timer = setTimeout(() => {
                setView('login');
                setFullName('');
                setEmail('');
                setPassword('');
                setIsOver18(false);
                setFullNameError('');
                setEmailError('');
                setPasswordError('');
                setAgeError('');
                setGeneralError('');
                setSuccessMessage('');
                setShowPassword(false);
            }, 300);
            return () => clearTimeout(timer);
        }
    }, [isOpen]);

    // Clear form when switching views
    useEffect(() => {
        setFullNameError('');
        setEmailError('');
        setPasswordError('');
        setAgeError('');
        setGeneralError('');
        setSuccessMessage('');
        setFullName('');
        setEmail('');
        setPassword('');
        setIsOver18(false);
    }, [view]);

    // Listen for custom event (mobile nav)
    useEffect(() => {
        const handleOpenModal = () => setIsOpen(true);
        window.addEventListener('open-user-modal', handleOpenModal);
        return () => window.removeEventListener('open-user-modal', handleOpenModal);
    }, []);

    // Block scroll
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [isOpen]);

    const validateFullName = (name) => {
        if (view === 'register' && !name.trim()) return "El nombre completo es obligatorio";
        return "";
    };

    const validateEmail = (val) => {
        if (!val) return "El correo es obligatorio";
        if (!val.includes('@')) return "El correo debe incluir un '@'";
        const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
        if (!emailRegex.test(val)) return "Ingresa un correo válido (ej. usuario@dominio.com)";
        return "";
    };

    const validatePassword = (val) => {
        if (!val) return "La contraseña es obligatoria";
        if (view === 'register') {
            if (val.length < 8) return "Mínimo 8 caracteres";
            if (!/[A-Z]/.test(val)) return "Debe incluir una mayúscula";
            if (!/[0-9]/.test(val)) return "Debe incluir un número";
            if (!/[!@#$%^&*]/.test(val)) return "Debe incluir un símbolo (!@#$%^&*)";
        }
        return "";
    };

    const validateAge = (checked) => {
        if (view === 'register' && !checked) return "Debes confirmar que eres mayor de 18 años";
        return "";
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setGeneralError('');
        setSuccessMessage('');
        
        const nameErr = validateFullName(fullName);
        const emailErr = validateEmail(email);
        const passErr = validatePassword(password);
        const ageErr = validateAge(isOver18);
        
        setFullNameError(nameErr);
        setEmailError(emailErr);
        setPasswordError(passErr);
        setAgeError(ageErr);

        if (emailErr || passErr || nameErr || ageErr) return;

        setIsLoading(true);

        // MOCK AUTH DELAY
        setTimeout(() => {
            try {
                const fakeUser = {
                    id: 'fake-user-id',
                    email: email,
                    full_name: fullName || email.split('@')[0],
                    confirmed_at: new Date().toISOString()
                };

                localStorage.setItem('fakeUser', JSON.stringify(fakeUser));
                setUser(fakeUser);
                
                // Dispatch storage event for other components
                window.dispatchEvent(new Event('storage'));
                
                if (view === 'register') {
                    setSuccessMessage('¡Cuenta creada exitosamente! (Modo Demo)');
                    setTimeout(() => {
                        setIsOpen(false);
                        window.location.href = '/panel';
                    }, 1500);
                } else {
                    // LOGIN
                    window.location.href = '/panel';
                }
            } catch (error) {
                console.error('Auth error:', error);
                setGeneralError('Error en la autenticación simulada.');
            } finally {
                setIsLoading(false);
            }
        }, 1000);
    };

    const handleGoogleLogin = async () => {
        setIsLoading(true);
        setGeneralError('');
        
        // MOCK GOOGLE LOGIN
        setTimeout(() => {
            const fakeUser = {
                id: 'fake-google-user-id',
                email: 'demo@gmail.com',
                full_name: 'Usuario Demo Google',
                confirmed_at: new Date().toISOString()
            };
            localStorage.setItem('fakeUser', JSON.stringify(fakeUser));
            window.dispatchEvent(new Event('storage'));
            window.location.href = '/panel';
        }, 1000);
    };

    const handleLogout = async () => {
        localStorage.removeItem('fakeUser');
        setUser(null);
        setIsOpen(false);
        window.dispatchEvent(new Event('storage'));
        window.location.href = '/';
    };

    // Get first name only for display
    const displayName = userName ? userName.split(' ')[0] : '';

    return (
        <>
            {/* Trigger Button */}
            <a 
                href="#" 
                title={user ? "Mi Panel" : "Ingresar"}
                className={`nav-icon user-trigger ${user ? 'logged-in' : ''}`}
                onClick={(e) => { 
                    e.preventDefault(); 
                    if (user) {
                        window.location.href = '/panel';
                    } else {
                        setIsOpen(true); 
                    }
                }}
            >
                {user ? (
                    <>
                        <span className="user-btn-desktop">
                            <span className="material-symbols-outlined">account_circle</span>
                            Mi Panel
                        </span>
                        <span className="material-symbols-outlined user-icon-mobile">account_circle</span>
                    </>
                ) : (
                    <>
                        <span className="user-btn-desktop">
                            <span className="material-symbols-outlined">login</span>
                            Ingresar
                        </span>
                        <span className="material-symbols-outlined user-icon-mobile">person</span>
                    </>
                )}
            </a>

            {/* Modal Portal */}
            {mounted && createPortal(
                <AnimatePresence>
                    {isOpen && (
                        <motion.div 
                            className="modal-overlay user-modal-overlay active"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={(e) => { if (e.target === e.currentTarget) setIsOpen(false); }}
                            style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', zIndex: 9999 }}
                        >
                            <motion.div 
                                className="modal-content glass user-modal-content"
                                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            >
                                <button className="close-btn" onClick={() => setIsOpen(false)}>
                                    <span className="material-symbols-outlined">close</span>
                                </button>
                                
                                <div className="user-modal-body">
                                    <div className="user-modal-logo-wrapper">
                                        <img src="/Logo/Logo horizontal.svg" alt="1decien" className="user-modal-logo" />
                                    </div>
                                    
                                    <div style={{ 
                                        backgroundColor: 'rgba(255, 193, 7, 0.2)', 
                                        color: '#ffc107', 
                                        padding: '10px', 
                                        borderRadius: '8px', 
                                        marginBottom: '15px', 
                                        fontSize: '0.85rem', 
                                        textAlign: 'center',
                                        border: '1px solid rgba(255, 193, 7, 0.3)'
                                    }}>
                                        <span className="material-symbols-outlined" style={{ fontSize: '16px', verticalAlign: 'middle', marginRight: '5px' }}>warning</span>
                                        <strong>Modo Demo:</strong> Esta es una página de portafolio. El inicio de sesión es simulado.
                                    </div>

                                    <h3 className="user-modal-title">
                                        {view === 'login' ? 'Bienvenido' : 'Crear Cuenta'}
                                    </h3>
                                    <p className="user-modal-subtitle">
                                        {view === 'login' ? 'Ingresa a tu portal de paciente' : 'Únete a la comunidad 1decien'}
                                    </p>
                                    
                                    <form className="user-login-form" onSubmit={handleSubmit} noValidate>
                                        
                                        {/* General Error Message */}
                                        {generalError && (
                                            <div className="general-error-msg">
                                                <span className="material-symbols-outlined">error</span>
                                                {generalError}
                                            </div>
                                        )}
                                        
                                        {/* Success Message */}
                                        {successMessage && (
                                            <div className="success-msg">
                                                <span className="material-symbols-outlined">check_circle</span>
                                                {successMessage}
                                            </div>
                                        )}
                                        
                                        {/* Full Name (Register only) */}
                                        {view === 'register' && (
                                            <div className={`input-group ${fullNameError ? 'error' : ''}`}>
                                                <div className="input-wrapper">
                                                    <span className="material-symbols-outlined input-icon">person</span>
                                                    <input 
                                                        type="text" 
                                                        placeholder="Nombre Completo" 
                                                        value={fullName}
                                                        onChange={(e) => {
                                                            setFullName(e.target.value);
                                                            if (fullNameError) setFullNameError(validateFullName(e.target.value));
                                                        }}
                                                    />
                                                </div>
                                                {fullNameError && <span className="error-msg">{fullNameError}</span>}
                                            </div>
                                        )}

                                        {/* Email */}
                                        <div className={`input-group ${emailError ? 'error' : ''}`}>
                                            <div className="input-wrapper">
                                                <span className="material-symbols-outlined input-icon">mail</span>
                                                <input 
                                                    type="email" 
                                                    placeholder="Correo Electrónico" 
                                                    value={email}
                                                    onChange={(e) => {
                                                        setEmail(e.target.value);
                                                        if (emailError) setEmailError(validateEmail(e.target.value));
                                                    }}
                                                />
                                            </div>
                                            {emailError && <span className="error-msg">{emailError}</span>}
                                        </div>
                                        
                                        {/* Password */}
                                        <div className={`input-group ${passwordError ? 'error' : ''}`}>
                                            <div className="input-wrapper">
                                                <span className="material-symbols-outlined input-icon">lock</span>
                                                <input 
                                                    type={showPassword ? "text" : "password"} 
                                                    placeholder="Contraseña" 
                                                    value={password}
                                                    onChange={(e) => {
                                                        setPassword(e.target.value);
                                                        if (passwordError) setPasswordError(validatePassword(e.target.value));
                                                    }}
                                                />
                                                <button 
                                                    type="button"
                                                    className="toggle-password-btn"
                                                    onClick={() => setShowPassword(!showPassword)}
                                                    tabIndex="-1"
                                                >
                                                    <span className="material-symbols-outlined">
                                                        {showPassword ? 'visibility' : 'visibility_off'}
                                                    </span>
                                                </button>
                                            </div>
                                            {passwordError && <span className="error-msg">{passwordError}</span>}
                                        </div>
                                        
                                        {/* Age Checkbox (Register only) */}
                                        {view === 'register' && (
                                            <div className={`checkbox-container ${ageError ? 'error' : ''}`}>
                                                <label className="custom-checkbox-label">
                                                    <input 
                                                        type="checkbox" 
                                                        checked={isOver18} 
                                                        onChange={(e) => {
                                                            setIsOver18(e.target.checked);
                                                            if (ageError) setAgeError(validateAge(e.target.checked));
                                                        }}
                                                    />
                                                    <span className="checkmark"></span>
                                                    <span className="checkbox-text">Confirmo que soy mayor de 18 años.</span>
                                                </label>
                                                {ageError && <span className="error-msg">{ageError}</span>}
                                            </div>
                                        )}

                                        <button type="submit" className="btn btn-primary btn-full" disabled={isLoading}>
                                            {isLoading ? (
                                                <span className="loading-spinner"></span>
                                            ) : (
                                                view === 'login' ? 'Ingresar (Demo)' : 'Registrarse (Demo)'
                                            )}
                                        </button>
                                    </form>
                                    
                                    <div className="divider">
                                        <span>o continúa con</span>
                                    </div>
                                    
                                    <button className="btn-google" onClick={handleGoogleLogin} disabled={isLoading}>
                                        <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google" className="google-icon" />
                                        <span>Google (Demo)</span>
                                    </button>
                                    
                                    <p className="terms-text">
                                        Al ingresar, aceptas nuestros <a href="#">Términos y Condiciones</a> y <a href="#">Política de Privacidad</a>.
                                    </p>
                                    
                                    <div className="register-link-wrapper">
                                        {view === 'login' ? (
                                            <>¿No tienes cuenta? <button type="button" className="register-link" onClick={() => setView('register')}>Regístrate aquí</button></>
                                        ) : (
                                            <>¿Ya tienes cuenta? <button type="button" className="register-link" onClick={() => setView('login')}>Inicia Sesión</button></>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>,
                document.body
            )}
        </>
    );
}
