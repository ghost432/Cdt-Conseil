import React from 'react';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './LegalPages.css';

const TermsConditions: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('footer.terms'),
        'Conditions générales d\'utilisation et de vente des services de Cdt-Conseil. Lisez nos termes pour l\'accompagnement à la création de société.',
        'conditions générales, CGV, CGU, termes, Cdt-Conseil, services d\'accompagnement'
    );

    return (
        <div className="legal-page fade-in-up">
            <div className="container">
                <h1>{t('terms.title')}</h1>

                <section>
                    <h2>{t('terms.obj_title')}</h2>
                    <p>{t('terms.obj_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.serv_title')}</h2>
                    <p>{t('terms.serv_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.cmd_title')}</h2>
                    <p>{t('terms.cmd_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.price_title')}</h2>
                    <p>{t('terms.price_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.pay_title')}</h2>
                    <p>{t('terms.pay_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.exec_title')}</h2>
                    <p>{t('terms.exec_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.resp_title')}</h2>
                    <p>{t('terms.resp_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.prop_title')}</h2>
                    <p>{t('terms.prop_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.conf_title')}</h2>
                    <p>{t('terms.conf_text')}</p>
                </section>

                <section>
                    <h2>{t('terms.mod_title')}</h2>
                    <p>{t('terms.mod_text')}</p>
                </section>
            </div>
        </div>
    );
};

export default TermsConditions;
