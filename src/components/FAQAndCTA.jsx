import React, { useState } from 'react';
import ProductModal from './ProductModal';

export default function FAQAndCTA({ faqs }) {
    const [activeProduct, setActiveProduct] = useState(null);

    return (
        <>
            {/* FAQ Section */}
            <section className="faq-section">
                <div className="faq-container">
                    <h2 className="section-title faq-title">Preguntas Frecuentes</h2>
                    
                    {faqs.map((faq, index) => (
                        <details key={index} className="faq-item">
                            <summary className="faq-question">
                                {faq.question}
                                <span className="material-symbols-outlined faq-icon">expand_more</span>
                            </summary>
                            <div className="faq-answer">
                                <p>{faq.answer}</p>
                            </div>
                        </details>
                    ))}
                </div>
            </section>

            {/* Final CTA Section */}
            <section className="final-cta-section">
                <div className="final-cta-content">
                    <h2 className="final-cta-title">TU MOMENTO ES AHORA</h2>
                    <p className="final-cta-subtitle">Únete a miles de hombres que ya han tomado el control</p>
                    <div className="final-cta-bottle-space">
                        <div className="static-bottle-group">
                            <div className="static-float-wrapper delay-1" style={{ zIndex: 1 }}>
                                <img 
                                    src="/img/resistCut.PNG" 
                                    alt="Resist" 
                                    className="static-bottle left" 
                                    onClick={() => setActiveProduct('bottle-left')}
                                />
                            </div>
                            <div className="static-float-wrapper" style={{ zIndex: 10 }}>
                                <img 
                                    src="/img/calmCut.PNG" 
                                    alt="Calm" 
                                    className="static-bottle center" 
                                    onClick={() => setActiveProduct('bottle-center')}
                                />
                            </div>
                            <div className="static-float-wrapper delay-2" style={{ zIndex: 1 }}>
                                <img 
                                    src="/img/forceCut.png" 
                                    alt="Force" 
                                    className="static-bottle right" 
                                    onClick={() => setActiveProduct('bottle-right')}
                                />
                            </div>
                        </div>
                    </div>
                    <a href="/comprar" className="cta-button final-cta-button">
                        <span class="material-symbols-outlined">shopping_cart</span>
                        COMPRAR AHORA
                    </a>
                </div>
            </section>

            <ProductModal productId={activeProduct} onClose={() => setActiveProduct(null)} />
        </>
    );
}
