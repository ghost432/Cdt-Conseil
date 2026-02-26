import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './LegalPages.css';

const PrivacyPolicy: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('footer.privacy'),
        'Politique de confidentialité de Cdt-Conseil. Découvrez comment nous protégeons vos données personnelles dans le cadre de nos services de conseil.',
        'politique confidentialité, protection des données, RGPD, Cdt-Conseil, vie privée'
    );

    return (
        <div className="legal-page fade-in-up">
            <div className="container">
                <h1>{t('privacy.title')}</h1>

                <section>
                    <p>{t('privacy.intro')}</p>
                </section>

                <section>
                    <h2>{t('privacy.collect_title')}</h2>
                    <p>{t('privacy.collect_text')}</p>
                </section>

                <section>
                    <h2>{t('privacy.security_title')}</h2>
                    <p>{t('privacy.security_text')}</p>
                </section>

                <section>
                    <h2>{t('privacy.access_title')}</h2>
                    <p>{t('privacy.access_text')}</p>
                </section>

                <section>
                    <h2>{t('privacy.cookies_title')}</h2>
                    <p>{t('privacy.cookies_text')}</p>
                </section>

                <section>
                    <h2>{t('privacy.mods_title')}</h2>
                    <p>{t('privacy.mods_text')}</p>
                </section>

                <section>
                    <h2>{t('privacy.contact_title')}</h2>
                    <p>{t('privacy.contact_text')} <a href="mailto:contact@cdt-conseil.eu">contact@cdt-conseil.eu</a></p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicy;
