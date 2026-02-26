import React from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const Hero: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section id="accueil" className="hero">
            <div className="hero-overlay"></div>
            <div className="container hero-content fade-in-up">
                <span className="agency-badge">{t('hero.badge')}</span>
                <h1>{t('hero.title_start')}<br />{t('hero.title_end')}</h1>
                <p className="hero-description">{t('hero.description')}</p>

                <div className="hero-stats-images">
                    <img src="/stats-1.webp" alt="Notre expertise - 24 ans, 1er cabinet, 35000 formalités" className="hero-stat-img" />
                    <img src="/stats-2.webp" alt="Note clients 9.6/10 Excellent" className="hero-stat-img" />
                </div>

            </div>
        </section>
    );
};

export default Hero;
