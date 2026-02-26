import React from 'react';
import { Link } from 'react-router-dom';
import { MdCheck, MdBusinessCenter, MdVerifiedUser, MdPhoneInTalk } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import './Features.css';

const Features: React.FC = () => {
    const { t } = useTranslation();

    // Get points from translation as array
    const points = t('features.points', { returnObjects: true }) as string[];

    return (
        <section id="features" className="features">
            <div className="container">
                {/* Section: Pourquoi nous choisir ? */}
                <div className="why-us-section fade-in-up">
                    <div className="why-us-header">
                        <h2>{t('features.why_us_title')}</h2>
                        <div className="accent-line"></div>
                        <p className="subtitle">{t('features.why_us_subtitle')}</p>
                    </div>

                    <div className="why-us-grid">
                        {points.map((point, index) => (
                            <div className="why-us-item" key={index}>
                                <div className="icon-wrapper">
                                    <MdCheck className="check-icon" />
                                </div>
                                <span>{point}</span>
                            </div>
                        ))}
                    </div>

                    <div className="why-us-cta">
                        <Link to="/appel-telephonique-avec-un-expert" className="btn btn-primary btn-lg">
                            <MdPhoneInTalk style={{ verticalAlign: 'middle', marginRight: '10px' }} /> {t('features.expert_call_btn')}
                        </Link>
                    </div>
                </div>

                <div className="home-sections-container">
                    {/* Section 1: Création Internationale */}
                    <div className="feature-section-row">
                        <div className="section-content">
                            <h2>{t('features.creation_title')}</h2>
                            <p>{t('features.creation_desc')}</p>
                            <div className="section-cards-grid">
                                <div className="home-cta-card">
                                    <MdBusinessCenter className="card-icon" />
                                    <h3>{t('features.creation_london')}</h3>
                                    <p>{t('features.creation_london_desc')}</p>
                                    <Link to="/souscription-creation-societe-a-londres" className="btn btn-primary">{t('features.subscribe')}</Link>
                                </div>
                                <div className="home-cta-card">
                                    <MdBusinessCenter className="card-icon" />
                                    <h3>{t('features.creation_belgium')}</h3>
                                    <p>{t('features.creation_belgium_desc')}</p>
                                    <Link to="/souscription-creation-societe-en-belgique" className="btn btn-primary">{t('features.subscribe')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="section-image">
                            <img src="/london-bridge.jpg" alt="London Bridge" />
                        </div>
                    </div>

                    {/* Section 2: Expertise & Conseil */}
                    <div className="feature-section-row reverse">
                        <div className="section-content">
                            <h2>{t('features.expertise_title')}</h2>
                            <p>{t('features.expertise_desc')}</p>
                            <div className="section-cards-grid">
                                <div className="home-cta-card highlight-red">
                                    <MdVerifiedUser className="card-icon" />
                                    <h3>{t('features.verification_title')}</h3>
                                    <p>{t('features.verification_desc')}</p>
                                    <Link to="/verification" className="btn btn-primary">{t('features.launch')}</Link>
                                </div>
                                <div className="home-cta-card">
                                    <MdPhoneInTalk className="card-icon" />
                                    <h3>{t('features.expert_call_title')}</h3>
                                    <p>{t('features.expert_call_desc')}</p>
                                    <Link to="/appel-telephonique-avec-un-expert" className="btn btn-primary">{t('features.book_appt')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="section-image">
                            <img src="/cityscape.jpg" alt="Business Cityscape" />
                        </div>
                    </div>

                    {/* Section 3: Gestion & Domiciliation (New) */}
                    <div className="feature-section-row">
                        <div className="section-content">
                            <h2>{t('features.domiciliation_title')}</h2>
                            <p>{t('features.domiciliation_desc')}</p>
                            <div className="section-cards-grid">
                                <div className="home-cta-card">
                                    <MdBusinessCenter className="card-icon" />
                                    <h3>{t('features.domiciliation_card')}</h3>
                                    <p>{t('features.domiciliation_card_desc')}</p>
                                    <Link to="/contact" className="btn btn-outline">{t('common.learn_more')}</Link>
                                </div>
                                <div className="home-cta-card">
                                    <MdBusinessCenter className="card-icon" />
                                    <h3>{t('features.transfer_title')}</h3>
                                    <p>{t('features.transfer_desc')}</p>
                                    <Link to="/transfert-de-siege" className="btn btn-primary">{t('features.start')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="section-image">
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop" alt="Administrative Services" />
                        </div>
                    </div>

                    {/* Section 4: Accroissement & Fiscalité (New) */}
                    <div className="feature-section-row reverse">
                        <div className="section-content">
                            <h2>{t('features.optimization_title')}</h2>
                            <p>{t('features.optimization_desc')}</p>
                            <div className="section-cards-grid">
                                <div className="home-cta-card">
                                    <MdVerifiedUser className="card-icon" />
                                    <h3>{t('features.audit_title')}</h3>
                                    <p>{t('features.audit_desc')}</p>
                                    <Link to="/contact" className="btn btn-outline">{t('features.consultation')}</Link>
                                </div>
                                <div className="home-cta-card">
                                    <MdBusinessCenter className="card-icon" />
                                    <h3>{t('features.bp_title')}</h3>
                                    <p>{t('features.bp_desc')}</p>
                                    <Link to="/contact" className="btn btn-primary">{t('features.contact_us')}</Link>
                                </div>
                            </div>
                        </div>
                        <div className="section-image">
                            <img src="https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2074&auto=format&fit=crop" alt="Strategy & Growth" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Features;
