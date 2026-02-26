import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdAssignment, MdGavel, MdQueryBuilder, MdCheckCircle, MdContactSupport } from 'react-icons/md';
import './Transfert.css';

const Transfert: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('header.transfer_seat'),
        'Transférez facilement le siège social de votre entreprise avec Cdt-Conseil. Découvrez nos services d\'accompagnement juridique et administratif.',
        'transfert siège social, création de société, Cdt-Conseil, accompagnement juridique, transfert entreprise'
    );
    const [openIndex, setOpenIndex] = React.useState<number | null>(null);

    const faqData = t('transfert.faq', { returnObjects: true }) as { q: string, a: string }[];

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="transfert-page fade-in-up">
            <div className="transfert-hero">
                <div className="container hero-grid">
                    <div className="hero-text">
                        <h1>{t('transfert.hero_title')}</h1>
                        <p>{t('transfert.hero_text')}</p>
                        <a href="/verification" className="btn btn-primary mt-4">{t('transfert.request_verif')}</a>
                    </div>
                    <div className="hero-image-wrapper">
                        <img src="/transfert-hero.png" alt="Consulting international" className="hero-image" />
                    </div>
                </div>
            </div>

            <section className="transfert-process container">
                <h2>{t('transfert.process_title')}</h2>
                <div className="process-steps">
                    <div className="process-card">
                        <MdAssignment className="process-icon" />
                        <h3>{t('transfert.process_step1_title')}</h3>
                        <p>{t('transfert.process_step1_text')}</p>
                    </div>
                    <div className="process-card">
                        <MdGavel className="process-icon" />
                        <h3>{t('transfert.process_step2_title')}</h3>
                        <p>{t('transfert.process_step2_text')}</p>
                    </div>
                    <div className="process-card">
                        <MdQueryBuilder className="process-icon" />
                        <h3>{t('transfert.process_step3_title')}</h3>
                        <p>{t('transfert.process_step3_text')}</p>
                    </div>
                    <div className="process-card">
                        <MdCheckCircle className="process-icon" />
                        <h3>{t('transfert.process_step4_title')}</h3>
                        <p>{t('transfert.process_step4_text')}</p>
                    </div>
                </div>
            </section>

            <section className="transfert-faq dark-alt">
                <div className="container">
                    <h2>{t('transfert.faq_title')}</h2>
                    <div className="faq-accordion">
                        {Array.isArray(faqData) && faqData.map((item, index) => (
                            <div key={index} className={`faq-item ${openIndex === index ? 'active' : ''}`}>
                                <div className="faq-question" onClick={() => toggleFaq(index)}>
                                    <h4>{item.q}</h4>
                                    <span className="faq-toggle">{openIndex === index ? '-' : '+'}</span>
                                </div>
                                <div className="faq-answer">
                                    <p>{item.a}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <div className="transfert-cta container">
                <MdContactSupport className="cta-icon" />
                <h3>{t('transfert.cta_title')}</h3>
                <p>{t('transfert.cta_text')}</p>
                <div className="cta-buttons">
                    <a href="/verification" className="btn btn-outline">{t('transfert.request_verif')}</a>
                    <a href="https://wa.me/33766390992" target="_blank" rel="noopener noreferrer" className="btn btn-outline ml-3">{t('creer_societe.contact_expert')}</a>
                </div>
            </div>
        </div>
    );
};

export default Transfert;
