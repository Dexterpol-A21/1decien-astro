import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';

const productData = {
    'bottle-left': {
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
    'bottle-center': {
        title: 'EQUILIBRIO QUE FORTALECE',
        subtitle: 'PAQUETE TOTAL (FORCÉ + RESIST + CALM)',
        description: 'La solución integral para el dominio absoluto. <strong>Incluye la colección completa:</strong> <span style="color: #EF4444; font-weight: 600;">FORCÉ</span> para potencia, <span style="color: #4ADE80; font-weight: 600;">RESIST</span> para duración y <span style="color: #22D3EE; font-weight: 600;">CALM</span> para enfoque. <br/><br/>✓ Acceso al protocolo completo de 6 semanas<br/>✓ Comunidad privada + soporte prioritario<br/>✓ Envío express discreto incluido',
        price: '$89.99 / mes',
        img: '/img/calmCut.PNG',
        secondaryImages: ['/img/resistCut.PNG', '/img/forceCut.png'],
        color: '#22D3EE',
        learnMoreLinks: [
            { name: 'FORCÉ', url: '/journal/force-funciona', color: '#EF4444' },
            { name: 'RESIST', url: '/journal/resist-funciona', color: '#4ADE80' },
            { name: 'CALM', url: '/journal/calm-funciona', color: '#22D3EE' }
        ]
    },
    'bottle-right': {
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
};

export default function ProductModal({ productId, onClose }) {
    const data = productData[productId];

    useEffect(() => {
        if (productId) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [productId]);

    if (!data) return null;

    return createPortal(
        <AnimatePresence>
            {productId && (
                <motion.div 
                    className="modal-overlay product-modal-overlay active"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
                >
                    <motion.div 
                        className="modal-content glass product-modal-content"
                        initial={{ scale: 0.9, opacity: 0, y: 20 }}
                        animate={{ scale: 1, opacity: 1, y: 0 }}
                        exit={{ scale: 0.9, opacity: 0, y: 20 }}
                    >
                        <button className="close-btn" onClick={onClose}>
                            <span className="material-symbols-outlined">close</span>
                        </button>
                        
                        <div className="product-modal-grid">
                            <div className="product-image-col">
                                <div className="modal-bottle-wrapper" data-package={productId}>
                                    <div 
                                        className="modal-glow" 
                                        style={{ background: `radial-gradient(circle, ${data.color} 0%, transparent 70%)` }}
                                    ></div>
                                    <img src={data.img} alt={data.title} className="modal-bottle-img main" />
                                    {data.secondaryImages && data.secondaryImages.map((src, index) => (
                                        <img 
                                            key={index} 
                                            src={src} 
                                            alt="Producto incluido" 
                                            className={`modal-bottle-img secondary secondary-${index + 1}`} 
                                        />
                                    ))}
                                </div>
                            </div>
                            
                            <div className="product-info-col">
                                <h4 className="product-subtitle">{data.subtitle}</h4>
                                <h2 className="product-title">{data.title}</h2>
                                <p className="product-description" dangerouslySetInnerHTML={{ __html: data.description }}></p>
                                
                                {/* Learn More Links */}
                                <div className="learn-more-links">
                                    <span className="learn-more-label">Conocer más:</span>
                                    {data.learnMoreLinks.map((link, i) => (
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
                                    <span className="product-price">{data.price}</span>
                                    <button className="btn btn-primary product-buy-btn">
                                        Comprar Ahora
                                        <span className="material-symbols-outlined">arrow_forward</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>,
        document.body
    );
}
