import React from 'react';
import './JournalSidebar.css';

const journalArticles = [
    {
        tag: "PROGRESO",
        title: "¿Cuánto Tarda en Hacer Efecto 1decien?",
        readTime: "7 min",
        color: "#86efac",
        href: "/journal/cuanto-tarda-hacer-efecto"
    },
    {
        tag: "CIENCIA",
        title: "¿FORCE Funciona? Análisis Completo",
        readTime: "7 min",
        color: "#4ADE80",
        href: "/journal/force-funciona"
    },
    {
        tag: "CIENCIA",
        title: "¿RESIST Funciona? Control de Ansiedad",
        readTime: "7 min",
        color: "#22D3EE",
        href: "/journal/resist-funciona"
    },
    {
        tag: "CIENCIA",
        title: "¿CALM Funciona? Control Eyaculatorio",
        readTime: "6 min",
        color: "#EF4444",
        href: "/journal/calm-funciona"
    },
    {
        tag: "REALIDAD",
        title: "El Mito de la Pastilla Mágica",
        readTime: "5 min",
        color: "#00d8c3",
        href: "/journal/mito-pastilla-magica"
    },
    {
        tag: "FILOSOFÍA",
        title: "Hardware vs. Software",
        readTime: "6 min",
        color: "#A78BFA",
        href: "/journal/hardware-vs-software"
    },
    {
        tag: "HÁBITOS",
        title: "La Rutina del 1%",
        readTime: "5 min",
        color: "#22D3EE",
        href: "/journal/rutina-1-porciento"
    },
    {
        tag: "CIENCIA",
        title: "Anatomía de FORCE y RESIST",
        readTime: "8 min",
        color: "#FACC15",
        href: "/journal/anatomia-force-resist"
    }
];

export default function JournalSidebar({ currentTitle }) {
    // Filter out the current article
    const sidebarArticles = journalArticles
        .filter(article => article.title !== currentTitle);

    return (
        <aside className="journal-sidebar">
            <div className="sidebar-sticky">
                <h3>Más del Journal</h3>
                <div className="sidebar-list">
                    {sidebarArticles.map((article, index) => (
                        <a key={index} href={article.href} className="sidebar-card">
                            <span 
                                className="sidebar-tag" 
                                style={{ color: article.color }}
                            >
                                {article.tag}
                            </span>
                            <h4>{article.title}</h4>
                            <span className="sidebar-meta">{article.readTime} de lectura</span>
                        </a>
                    ))}
                </div>
                
                <div className="sidebar-cta">
                    <h4>¿Listo para empezar?</h4>
                    <p>Únete al 1% que toma el control.</p>
                    <a href="/comprar" className="sidebar-btn">Ver Productos</a>
                </div>
            </div>
        </aside>
    );
}
