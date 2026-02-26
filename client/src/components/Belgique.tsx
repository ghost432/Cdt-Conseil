import React from 'react';
import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdMap, MdGavel, MdEuroSymbol, MdLanguage, MdOutlineAssessment, MdFactCheck, MdAppRegistration, MdAssignmentTurnedIn, MdCalculate } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import './Belgique.css';

const Belgique: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('belgique.hero_title'),
        'Lancez votre entreprise en Belgique avec l\'expertise de Cdt-Conseil. Découvrez les avantages juridiques, fiscaux et stratégiques du marché belge.',
        'création société Belgique, entreprise Belgique, Cdt-Conseil, fiscalité belge, avantages Belgique'
    );

    return (
        <div className="belgique-page fade-in-up">
            <div className="belgique-header">
                <div className="container header-grid">
                    <div className="header-text">
                        <h1>{t('belgique.hero_title')}</h1>
                        <p>{t('belgique.hero_text')}</p>
                        <div style={{ marginTop: '30px' }}>
                            <Link to="/souscription-creation-societe-en-belgique" className="btn btn-primary" style={{ background: 'var(--accent-red)', border: 'none' }}>
                                {t('common.subscribe_now')}
                            </Link>
                        </div>
                    </div>
                    <div className="header-image-wrapper">
                        <img src="/belgium-architecture.png" alt="Belgique Architecture" className="header-image" />
                    </div>
                </div>
            </div>

            <div className="container belgique-content">

                <section className="belgique-section">
                    <h2>{t('belgique.why_title')}</h2>
                    <div className="belgique-grid">
                        <div className="belgique-card">
                            <MdMap className="belgique-icon" />
                            <h3>{t('belgique.why_strat_title')}</h3>
                            <p>{t('belgique.why_strat_text')}</p>
                        </div>
                        <div className="belgique-card">
                            <MdGavel className="belgique-icon" />
                            <h3>{t('belgique.why_legal_title')}</h3>
                            <p>{t('belgique.why_legal_text')}</p>
                        </div>
                        <div className="belgique-card">
                            <MdEuroSymbol className="belgique-icon" />
                            <h3>{t('belgique.why_fiscal_title')}</h3>
                            <p>{t('belgique.why_fiscal_text')}</p>
                        </div>
                        <div className="belgique-card">
                            <MdLanguage className="belgique-icon" />
                            <h3>{t('belgique.why_culture_title')}</h3>
                            <p>{t('belgique.why_culture_text')}</p>
                        </div>
                    </div>
                </section>

                <section className="belgique-section dark-alt">
                    <h2>{t('belgique.consulting_title')}</h2>
                    <p className="section-intro">{t('belgique.consulting_intro')}</p>

                    <div className="services-list">
                        <div className="service-item">
                            <MdOutlineAssessment className="service-icon" />
                            <div className="service-text">
                                <h3>{t('belgique.service_eval_title')}</h3>
                                <p>{t('belgique.service_eval_text')}</p>
                            </div>
                        </div>
                        <div className="service-item">
                            <MdFactCheck className="service-icon" />
                            <div className="service-text">
                                <h3>{t('belgique.service_structure_title')}</h3>
                                <p>{t('belgique.service_structure_text')}</p>
                            </div>
                        </div>
                        <div className="service-item">
                            <MdAppRegistration className="service-icon" />
                            <div className="service-text">
                                <h3>{t('belgique.service_bce_title')}</h3>
                                <p>{t('belgique.service_bce_text')}</p>
                            </div>
                        </div>
                        <div className="service-item">
                            <MdAssignmentTurnedIn className="service-icon" />
                            <div className="service-text">
                                <h3>{t('belgique.service_admin_title')}</h3>
                                <p>{t('belgique.service_admin_text')}</p>
                            </div>
                        </div>
                        <div className="service-item">
                            <MdCalculate className="service-icon" />
                            <div className="service-text">
                                <h3>{t('belgique.service_tax_title')}</h3>
                                <p>{t('belgique.service_tax_text')}</p>
                            </div>
                        </div>
                    </div>
                </section>

                <div className="belgique-footer-cta">
                    <p>{t('belgique.footer_cta')}</p>
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '30px' }}>
                        <Link to="/souscription-creation-societe-en-belgique" className="btn btn-primary btn-souscrire">
                            {t('belgique.subscribe_belgium')}
                        </Link>
                        <a href="https://wa.me/33766390992" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                            {t('common.contact_us')}
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Belgique;
