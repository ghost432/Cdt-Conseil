import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdCheckCircle, MdSpeed, MdAccountBalance, MdTrendingUp, MdLocationCity, MdAssignmentTurnedIn, MdEuroSymbol, MdGavel } from 'react-icons/md';
import './CreerSociete.css';

const CreerSociete: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('header.create_company'),
        'Créer votre société à Londres ou en Belgique avec Cdt-Conseil. Profitez d\'un accompagnement complet, de l\'immatriculation à la comptabilité.',
        'créer société, création d\'entreprise, Londres, Belgique, Cdt-Conseil, accompagnement fiscal, domiciliation'
    );

    return (
        <div className="creer-societe-page fade-in-up">
            <section className="cs-hero">
                <div className="container cs-hero-content">
                    <h1>{t('creer_societe.hero_title')}</h1>
                    <p className="cs-hero-subtitle">{t('creer_societe.hero_subtitle')}</p>
                    <div className="cs-hero-cta">
                        <Link to="/souscription-creation-societe-a-londres" className="btn btn-primary">{t('creer_societe.subscribe_london')}</Link>
                        <a href="https://wa.me/33766390992" target="_blank" rel="noopener noreferrer" className="btn btn-outline ml-3">{t('creer_societe.contact_expert')}</a>
                    </div>
                </div>
            </section>

            <section className="cs-intro-grid container">
                <div className="cs-intro-card">
                    <MdTrendingUp className="cs-icon" />
                    <h3>{t('creer_societe.intro_forbes_title')}</h3>
                    <p>{t('creer_societe.intro_forbes_text')}</p>
                </div>
                <div className="cs-intro-card">
                    <MdGavel className="cs-icon" />
                    <h3>{t('creer_societe.intro_reputation_title')}</h3>
                    <p>{t('creer_societe.intro_reputation_text')}</p>
                </div>
                <div className="cs-intro-card">
                    <MdTrendingUp className="cs-icon" />
                    <h3>{t('creer_societe.intro_growth_title')}</h3>
                    <p>{t('creer_societe.intro_growth_text')}</p>
                </div>
                <div className="cs-intro-card">
                    <MdLocationCity className="cs-icon" />
                    <h3>{t('creer_societe.intro_prestige_title')}</h3>
                    <p>{t('creer_societe.intro_prestige_text')}</p>
                </div>
            </section>

            <section className="cs-advantages">
                <div className="container">
                    <h2 className="section-title">{t('creer_societe.advantages_title')}</h2>
                    <div className="advantages-grid">
                        <div className="advantage-item">
                            <MdSpeed />
                            <div>
                                <h4>{t('creer_societe.adv_speed_title')}</h4>
                                <p>{t('creer_societe.adv_speed_text')}</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <MdEuroSymbol />
                            <div>
                                <h4>{t('creer_societe.adv_capital_title')}</h4>
                                <p>{t('creer_societe.adv_capital_text')}</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <MdAssignmentTurnedIn />
                            <div>
                                <h4>{t('creer_societe.adv_object_title')}</h4>
                                <p>{t('creer_societe.adv_object_text')}</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <MdAccountBalance />
                            <div>
                                <h4>{t('creer_societe.adv_bank_title')}</h4>
                                <p>{t('creer_societe.adv_bank_text')}</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <MdTrendingUp />
                            <div>
                                <h4>{t('creer_societe.adv_tax_title')}</h4>
                                <p>{t('creer_societe.adv_tax_text')}</p>
                            </div>
                        </div>
                        <div className="advantage-item">
                            <MdCheckCircle />
                            <div>
                                <h4>{t('creer_societe.adv_close_title')}</h4>
                                <p>{t('creer_societe.adv_close_text')}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cs-procedure">
                <div className="container">
                    <h2 className="section-title">{t('creer_societe.how_title')}</h2>
                    <div className="procedure-steps">
                        <div className="step-card">
                            <span className="step-num">01</span>
                            <h4>{t('creer_societe.step1_title')}</h4>
                            <p>{t('creer_societe.step1_text')}</p>
                        </div>
                        <div className="step-card">
                            <span className="step-num">02</span>
                            <h4>{t('creer_societe.step2_title')}</h4>
                            <p>{t('creer_societe.step2_text')}</p>
                        </div>
                        <div className="step-card">
                            <span className="step-num">03</span>
                            <h4>{t('creer_societe.step3_title')}</h4>
                            <p>{t('creer_societe.step3_text')}</p>
                        </div>
                        <div className="step-card">
                            <span className="step-num">04</span>
                            <h4>{t('creer_societe.step4_title')}</h4>
                            <p>{t('creer_societe.step4_text')}</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cs-services container">
                <div className="cs-services-header">
                    <h2>{t('creer_societe.included_title')}</h2>
                    <p>{t('creer_societe.included_subtitle')}</p>
                </div>
                <div className="services-list">
                    <div className="service-card">
                        <div className="service-icon"><MdAssignmentTurnedIn /></div>
                        <h4>{t('creer_societe.service_assistant_title')}</h4>
                        <p>{t('creer_societe.service_assistant_text')}</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><MdAccountBalance /></div>
                        <h4>{t('creer_societe.service_bank_title')}</h4>
                        <p>{t('creer_societe.service_bank_text')}</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><MdTrendingUp /></div>
                        <h4>{t('creer_societe.service_accounting_title')}</h4>
                        <p>{t('creer_societe.service_accounting_text')}</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><MdGavel /></div>
                        <h4>{t('creer_societe.service_legal_title')}</h4>
                        <p>{t('creer_societe.service_legal_text')}</p>
                    </div>
                    <div className="service-card">
                        <div className="service-icon"><MdSpeed /></div>
                        <h4>{t('creer_societe.service_software_title')}</h4>
                        <p>{t('creer_societe.service_software_text')}</p>
                    </div>
                </div>
            </section>

            <div className="cs-footer-cta" style={{ textAlign: 'center', marginTop: '60px', padding: '50px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '20px' }}>
                <p style={{ fontSize: '18px', maxWidth: '800px', margin: '0 auto 30px', lineHeight: '1.6' }}>{t('creer_societe.footer_cta_text')}</p>
                <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '30px' }}>
                    <Link to="/souscription-creation-societe-a-londres" className="btn btn-primary" style={{ background: 'var(--accent-red)', color: 'white', border: 'none' }}>
                        {t('creer_societe.subscribe_london')}
                    </Link>
                    <a href="https://wa.me/33766390992" target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ background: 'white', color: 'var(--primary-blue)' }}>
                        {t('common.contact_us')}
                    </a>
                </div>
            </div>
        </div>
    );
};

export default CreerSociete;
