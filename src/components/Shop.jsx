import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const products = [
    {
        id: 'bottle-left',
        title: 'RESISTENCIA SUPERIOR',
        subtitle: 'PAQUETE CONTROL (RESIST + CALM)',
        description: 'Optimiza el tiempo de respuesta y fortalece tu dominio. <strong>Incluye:</strong> <span style="color: #4ADE80; font-weight: 600;">RESIST</span> para el control físico y <span style="color: #22D3EE; font-weight: 600;">CALM</span> para la serenidad mental. <br/><br/>✓ Acceso al protocolo de 6 semanas en Skool<br/>✓ Comunidad privada de soporte<br/>✓ Envío discreto a tu puerta',
        price: '$49.99 / mes',
        img: '/img/resistCut.PNG',
        secondaryImages: ['/img/calmCut.PNG'],
        color: '#4ADE80',
        learnMoreLinks: [
            { name: 'RESIST', url: '/journal/resist-funciona', color: '#4ADE80' },
            { name: 'CALM', url: '/journal/calm-funciona', color: '#22D3EE' }
        ]
    },
    {
        id: 'bottle-center',
        title: 'EQUILIBRIO QUE FORTALECE',
        subtitle: 'PAQUETE TOTAL (FORCÉ + RESIST + CALM)',
        description: 'La solución integral para el dominio absoluto. <strong>Incluye la colección completa:</strong> <span style="color: #EF4444; font-weight: 600;">FORCÉ</span> para potencia, <span style="color: #4ADE80; font-weight: 600;">RESIST</span> para duración y <span style="color: #22D3EE; font-weight: 600;">CALM</span> para enfoque. <br/><br/>✓ Acceso al protocolo completo de 6 semanas<br/>✓ Comunidad privada + soporte prioritario<br/>✓ Envío express discreto incluido',
        price: '$89.99 / mes',
        img: '/img/calmCut.PNG',
        secondaryImages: ['/img/resistCut.PNG', '/img/forceCut.png'],
        color: '#22D3EE',
        featured: true,
        learnMoreLinks: [
            { name: 'FORCÉ', url: '/journal/force-funciona', color: '#EF4444' },
            { name: 'RESIST', url: '/journal/resist-funciona', color: '#4ADE80' },
            { name: 'CALM', url: '/journal/calm-funciona', color: '#22D3EE' }
        ]
    },
    {
        id: 'bottle-right',
        title: 'POTENCIA SIN LÍMITES',
        subtitle: 'PAQUETE POTENCIA (FORCÉ + CALM)',
        description: 'Vitalidad explosiva y rendimiento físico inmediato. <strong>Incluye:</strong> <span style="color: #EF4444; font-weight: 600;">FORCÉ</span> para energía instantánea y <span style="color: #22D3EE; font-weight: 600;">CALM</span> para mantener el enfoque bajo presión. <br/><br/>✓ Acceso al protocolo de 6 semanas en Skool<br/>✓ Comunidad privada de soporte<br/>✓ Envío discreto a tu puerta',
        price: '$59.99 / mes',
        img: '/img/forceCut.png',
        secondaryImages: ['/img/calmCut.PNG'],
        color: '#EF4444',
        learnMoreLinks: [
            { name: 'FORCÉ', url: '/journal/force-funciona', color: '#EF4444' },
            { name: 'CALM', url: '/journal/calm-funciona', color: '#22D3EE' }
        ]
    }
];

export default function Shop() {
    const scrollContainer = useRef(null);

    useEffect(() => {
        const scrollToCenter = () => {
            if (window.innerWidth <= 768 && scrollContainer.current) {
                const cards = scrollContainer.current.children;
                if (cards.length >= 2) {
                    // Scroll to the second card (Calm)
                    cards[1].scrollIntoView({ behavior: 'instant', inline: 'center', block: 'nearest' });
                }
            }
        };

        // Run on mount
        scrollToCenter();

        // Optional: Run on resize if needed, but might be annoying
        // window.addEventListener('resize', scrollToCenter);
        // return () => window.removeEventListener('resize', scrollToCenter);
    }, []);

    return (
        <section className="shop-section">
            <div className="shop-container">
                <div className="mobile-logo-wrapper">
                    <img src="/Logo/Logo principal.svg" alt="1decien Logo" />
                </div>

                <motion.h1 
                    className="section-title text-center"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    NUESTROS <span className="text-gradient">PRODUCTOS</span>
                </motion.h1>
                
                <p className="shop-subtitle">
                    Herramientas diseñadas para potenciar tu transformación.
                </p>

                <div className="bento-grid" ref={scrollContainer}>
                    {products.map((product, index) => (
                        <motion.div 
                            key={product.id}
                            className={`bento-card glass ${product.featured ? 'featured' : ''}`}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.2 }}
                        >
                            <div className="product-modal-grid">
                                <div className="product-image-col">
                                    <div className="modal-bottle-wrapper" data-package={product.id}>
                                        <div 
                                            className="modal-glow" 
                                            style={{ background: `radial-gradient(circle, ${product.color} 0%, transparent 70%)` }}
                                        ></div>
                                        <img src={product.img} alt={product.title} className="modal-bottle-img main" />
                                        {product.secondaryImages && product.secondaryImages.map((src, i) => (
                                            <img 
                                                key={i} 
                                                src={src} 
                                                alt="Producto incluido" 
                                                className={`modal-bottle-img secondary secondary-${i + 1}`} 
                                            />
                                        ))}
                                    </div>
                                </div>
                                
                                <div className="product-info-col">
                                    <h4 className="product-subtitle">{product.subtitle}</h4>
                                    <h2 className="product-title">{product.title}</h2>
                                    <p className="product-description" dangerouslySetInnerHTML={{ __html: product.description }}></p>
                                    
                                    {/* Learn More Links */}
                                    <div className="learn-more-links">
                                        <span className="learn-more-label">Conocer más:</span>
                                        {product.learnMoreLinks.map((link, i) => (
                                            <a 
                                                key={i} 
                                                href={link.url} 
                                                className="learn-more-btn"
                                                style={{ 
                                                    borderColor: link.color,
                                                    color: link.color
                                                }}
                                            >
                                                {link.name}
                                            </a>
                                        ))}
                                    </div>
                                    
                                    <div className="product-price-row">
                                        <span className="product-price">{product.price}</span>
                                        <button className="btn btn-primary product-buy-btn">
                                            Comprar Ahora
                                            <span className="material-symbols-outlined">arrow_forward</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="shop-evaluation-cta">
                    <div className="evaluation-content">
                        <h3>¿No sabes cuál es para ti?</h3>
                        <p>Descubre tu fórmula ideal en menos de 2 minutos.</p>
                        <a href="/protocolos" className="btn-evaluation">
                            Evalúate Ahora
                            <span className="material-symbols-outlined">arrow_forward</span>
                        </a>
                    </div>
                </div>

                <div className="faq-section">
                    <div className="faq-container">
                        <h2 className="section-title faq-title text-center">Preguntas de Compra</h2>
                        
                        <details className="faq-item">
                            <summary className="faq-question">
                                ¿Qué métodos de pago aceptan?
                                <span className="material-symbols-outlined faq-icon">expand_more</span>
                            </summary>
                            <div className="faq-answer">
                                <p>Aceptamos todas las tarjetas de crédito y débito principales (Visa, Mastercard, Amex), así como PayPal y transferencias bancarias directas para tu comodidad y seguridad.</p>
                            </div>
                        </details>

                        <details className="faq-item">
                            <summary className="faq-question">
                                ¿Cuánto tarda el envío?
                                <span className="material-symbols-outlined faq-icon">expand_more</span>
                            </summary>
                            <div className="faq-answer">
                                <p>Los pedidos se procesan en 24 horas. El envío estándar toma de 3 a 5 días hábiles, mientras que el envío express llega en 1-2 días hábiles. Recibirás un número de guía para rastrear tu paquete en todo momento.</p>
                            </div>
                        </details>

                        <details className="faq-item">
                            <summary className="faq-question">
                                ¿Puedo cancelar mi suscripción?
                                <span className="material-symbols-outlined faq-icon">expand_more</span>
                            </summary>
                            <div className="faq-answer">
                                <p>Sí, tienes control total. Puedes pausar, modificar o cancelar tu suscripción mensual directamente desde tu panel de usuario en cualquier momento, sin penalizaciones ni preguntas.</p>
                            </div>
                        </details>

                        <details className="faq-item">
                            <summary className="faq-question">
                                ¿Tienen garantía de devolución?
                                <span className="material-symbols-outlined faq-icon">expand_more</span>
                            </summary>
                            <div className="faq-answer">
                                <p>Confiamos plenamente en nuestra fórmula. Si no estás satisfecho con los resultados después de 30 días de uso continuo, contáctanos para procesar un reembolso completo de tu primera compra.</p>
                            </div>
                        </details>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .shop-section {
                    padding: 120px 20px 60px;
                    min-height: 100vh;
                    background: radial-gradient(circle at 50% 0%, rgba(34, 211, 238, 0.15) 0%, rgba(29, 29, 27, 0) 60%);
                }

                .shop-container {
                    max-width: 1400px;
                    margin: 0 auto;
                }

                .shop-subtitle {
                    text-align: center;
                    font-family: 'Montserrat', sans-serif;
                    color: var(--color-text-gray);
                    margin-bottom: 3rem;
                    font-size: 1.1rem;
                }

                .bento-grid {
                    display: grid;
                    grid-template-columns: 1fr;
                    gap: 2rem;
                    padding: 1rem;
                }

                .bento-card {
                    border-radius: 20px;
                    overflow: hidden;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    transition: transform 0.3s ease, border-color 0.3s ease;
                    background: rgba(30, 30, 30, 0.45);
                    backdrop-filter: blur(20px);
                }

                .bento-card:hover {
                    border-color: rgba(255, 255, 255, 0.3);
                    transform: translateY(-5px);
                }

                /* Reuse global modal styles but scoped/adjusted if needed */
                .product-modal-grid {
                    min-height: 400px;
                    display: flex;
                    width: 100%;
                }

                .product-image-col {
                    flex: 1;
                    position: relative;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: radial-gradient(circle at center, rgba(255,255,255,0.05) 0%, transparent 70%);
                    min-height: 300px;
                }

                .product-info-col {
                    flex: 1.2;
                    padding: 3rem;
                    display: flex;
                    flex-direction: column;
                    justify-content: center;
                    border-left: 1px solid rgba(255,255,255,0.05);
                }

                .product-title {
                    font-size: 2.5rem;
                    line-height: 1;
                    margin-bottom: 1.5rem;
                    background: linear-gradient(to right, #fff, #ccc);
                    background-clip: text;
                    -webkit-background-clip: text;
                    -webkit-text-fill-color: transparent;
                    font-family: 'Bebas Neue', sans-serif;
                }

                .product-subtitle {
                    font-family: 'Montserrat', sans-serif;
                    font-size: 0.9rem;
                    text-transform: uppercase;
                    letter-spacing: 3px;
                    color: var(--color-text-gray);
                    margin-bottom: 0.5rem;
                }

                .product-description {
                    font-size: 1rem;
                    color: var(--color-text-gray);
                    margin-bottom: 1.5rem;
                    line-height: 1.6;
                }

                /* Learn More Links */
                .learn-more-links {
                    display: flex;
                    align-items: center;
                    gap: 0.75rem;
                    flex-wrap: wrap;
                    margin-bottom: 2rem;
                }

                .learn-more-label {
                    font-family: 'Montserrat', sans-serif;
                    font-size: 0.85rem;
                    color: var(--color-text-gray);
                    font-weight: 500;
                }

                .learn-more-btn {
                    display: inline-flex;
                    align-items: center;
                    padding: 0.4rem 0.9rem;
                    border: 1px solid;
                    border-radius: 20px;
                    font-family: 'Montserrat', sans-serif;
                    font-size: 0.75rem;
                    font-weight: 700;
                    text-decoration: none;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    transition: all 0.3s ease;
                    background: transparent;
                }

                .learn-more-btn:hover {
                    filter: brightness(1.3);
                    box-shadow: 0 0 12px currentColor;
                    transform: translateY(-2px);
                }

                .product-price-row {
                    display: flex;
                    align-items: center;
                    gap: 2rem;
                    margin-top: auto;
                }

                .product-price {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 2.5rem;
                    color: #fff;
                }

                .product-buy-btn {
                    display: flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 1rem 2rem;
                    border-radius: 50px;
                    font-weight: 700;
                    letter-spacing: 1px;
                }

                /* Evaluation CTA */
                .shop-evaluation-cta {
                    margin-top: 4rem;
                    padding: 3rem 2rem;
                    border-radius: 24px;
                    background: linear-gradient(135deg, rgba(0, 216, 195, 0.1), rgba(34, 211, 238, 0.05));
                    border: 1px solid rgba(0, 216, 195, 0.2);
                    text-align: center;
                    position: relative;
                    overflow: hidden;
                }

                .shop-evaluation-cta::before {
                    content: '';
                    position: absolute;
                    top: 0;
                    left: 0;
                    right: 0;
                    height: 1px;
                    background: linear-gradient(90deg, transparent, rgba(0, 216, 195, 0.5), transparent);
                }

                .evaluation-content h3 {
                    font-family: 'Bebas Neue', sans-serif;
                    font-size: 2rem;
                    color: #fff;
                    margin-bottom: 0.5rem;
                    letter-spacing: 1px;
                }

                .evaluation-content p {
                    color: var(--color-text-gray);
                    margin-bottom: 2rem;
                    font-size: 1.1rem;
                }

                .btn-evaluation {
                    display: inline-flex;
                    align-items: center;
                    gap: 0.5rem;
                    padding: 1rem 2.5rem;
                    background: transparent;
                    border: 1px solid #00d8c3;
                    color: #00d8c3;
                    border-radius: 50px;
                    font-weight: 700;
                    text-transform: uppercase;
                    letter-spacing: 1px;
                    text-decoration: none;
                    transition: all 0.3s ease;
                }

                .btn-evaluation:hover {
                    background: #00d8c3;
                    color: #000;
                    box-shadow: 0 0 20px rgba(0, 216, 195, 0.3);
                }

                /* Desktop Bento Layout */
                @media (min-width: 1200px) {
                    .bento-grid {
                        grid-template-columns: 1.2fr 0.8fr;
                        grid-template-rows: 1fr 1fr;
                        grid-template-areas: 
                            "item1 featured"
                            "item2 featured";
                        align-items: stretch;
                    }
                    
                    .bento-card:nth-child(1) { grid-area: item1; }
                    .bento-card:nth-child(2) { grid-area: featured; }
                    .bento-card:nth-child(3) { grid-area: item2; }
                    
                    .bento-card.featured {
                        height: 100%;
                    }

                    .bento-card.featured .product-modal-grid {
                        flex-direction: column;
                        height: 100%;
                    }

                    .bento-card.featured .product-image-col {
                        flex: 1.5;
                        min-height: 350px;
                    }

                    .bento-card.featured .product-info-col {
                        flex: 1;
                        border-left: none;
                        border-top: 1px solid rgba(255,255,255,0.05);
                        padding: 2.5rem;
                    }
                }

                @media (max-width: 900px) {
                    .product-modal-grid {
                        flex-direction: column;
                    }
                    
                    .product-info-col {
                        border-left: none;
                        border-top: 1px solid rgba(255,255,255,0.05);
                        padding: 2rem;
                    }

                    .product-image-col {
                        min-height: 300px;
                    }
                }

                @media (max-width: 768px) {
                    .shop-section {
                        padding-top: 40px;
                        padding-left: 0;
                        padding-right: 0;
                        overflow-x: hidden;
                    }

                    .shop-container {
                        padding: 0;
                    }

                    .shop-subtitle {
                        padding: 0 1rem;
                    }

                    /* Mobile Gallery Styles */
                    .bento-grid {
                        display: flex;
                        overflow-x: auto;
                        scroll-snap-type: x mandatory;
                        gap: 1rem;
                        padding: 1rem 5vw 2rem; /* Bottom padding for shadow/scroll */
                        scrollbar-width: none; /* Firefox */
                        -ms-overflow-style: none; /* IE/Edge */
                    }

                    .bento-grid::-webkit-scrollbar {
                        display: none;
                    }

                    .bento-card {
                        flex: 0 0 85vw; /* 85% of viewport width */
                        min-width: 85vw;
                        scroll-snap-align: center;
                        margin: 0;
                    }

                    .shop-evaluation-cta {
                        margin: 2rem 1rem 4rem;
                        padding: 2rem 1.5rem;
                    }
                }
            `}</style>
        </section>
    );
}
