import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './SubscriptionBelgique.css';

const europeanCountries = [
    { name: "Allemagne", flag: "🇩🇪" },
    { name: "Autriche", flag: "🇦🇹" },
    { name: "Belgique", flag: "🇧🇪" },
    { name: "Bulgarie", flag: "🇧🇬" },
    { name: "Chypre", flag: "🇨🇾" },
    { name: "Croatie", flag: "🇭🇷" },
    { name: "Danemark", flag: "🇩🇰" },
    { name: "Espagne", flag: "🇪🇸" },
    { name: "Estonie", flag: "🇪🇪" },
    { name: "Finlande", flag: "🇫🇮" },
    { name: "France", flag: "🇫🇷" },
    { name: "Grèce", flag: "🇬🇷" },
    { name: "Hongrie", flag: "🇭🇺" },
    { name: "Irlande", flag: "🇮🇪" },
    { name: "Italie", flag: "🇮🇹" },
    { name: "Lettonie", flag: "🇱🇻" },
    { name: "Lituanie", flag: "🇱🇹" },
    { name: "Luxembourg", flag: "🇱🇺" },
    { name: "Malte", flag: "🇲🇹" },
    { name: "Pays-Bas", flag: "🇳🇱" },
    { name: "Pologne", flag: "🇵🇱" },
    { name: "Portugal", flag: "🇵🇹" },
    { name: "Roumanie", flag: "🇷🇴" },
    { name: "Royaume-Uni", flag: "🇬🇧" },
    { name: "Slovaquie", flag: "🇸🇰" },
    { name: "Slovénie", flag: "🇸🇮" },
    { name: "Suède", flag: "🇸🇪" },
    { name: "Suisse", flag: "🇨🇭" },
    { name: "Tchéquie", flag: "🇨🇿" }
];

const SubscriptionBelgique: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('subscription_belgique.title'),
        'Souscrivez en ligne pour créer votre société en Belgique avec Cdt-Conseil. Profitez d\'une immatriculation rapide et d\'un accompagnement fiscal optimisé.',
        'souscription Belgique, créer société Belgique, SRL, SA, Cdt-Conseil, création entreprise belge'
    );
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        street: '',
        city: '',
        postal_code: '',
        country: 'France',
        company_type: '',
        additional_notes: ''
    });

    const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
    const [loading, setLoading] = useState(false);

    const companyTypes = [
        t('subscription_belgique.types.srl'),
        t('subscription_belgique.types.sa'),
        t('subscription_belgique.types.sc'),
        t('subscription_belgique.types.snc'),
        t('subscription_belgique.types.scomm'),
        t('subscription_belgique.types.simple')
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: '' });

        try {
            const response = await fetch('/api/subscriptions-belgique', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                window.alert(t('common.success_message'));
                navigate('/');
            } else {
                const err = await response.json();
                setStatus({ type: 'error', message: err.error || t('common.error_occurred') });
            }
        } catch (error) {
            setStatus({ type: 'error', message: t('common.connection_error') });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="subscription-belgique-page fade-in-up">
            <div className="container">
                <div className="sb-header">
                    <h1>{t('subscription_belgique.header')}</h1>
                    <p>{t('subscription_belgique.description')}</p>
                </div>

                <form className="sb-form" onSubmit={handleSubmit}>
                    {status.type && (
                        <div className={`alert alert-${status.type}`}>
                            {status.message}
                        </div>
                    )}

                    <div className="form-section">
                        <h3>{t('common.contact_info')}</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>{t('common.first_name')} *</label>
                                <input type="text" name="first_name" value={formData.first_name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>{t('common.last_name')} *</label>
                                <input type="text" name="last_name" value={formData.last_name} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>{t('common.email')} *</label>
                                <input type="email" name="email" value={formData.email} onChange={handleChange} required />
                            </div>
                            <div className="form-group">
                                <label>{t('common.phone')} *</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('common.address')}</h3>
                        <div className="form-group">
                            <label>{t('common.street')}</label>
                            <input type="text" name="street" value={formData.street} onChange={handleChange} />
                        </div>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>{t('common.city')}</label>
                                <input type="text" name="city" value={formData.city} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>{t('common.postal_code')}</label>
                                <input type="text" name="postal_code" value={formData.postal_code} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>{t('common.country')}</label>
                                <select name="country" value={formData.country} onChange={handleChange}>
                                    <option value="">{t('common.select_country')}</option>
                                    {europeanCountries.map((c, index) => (
                                        <option key={index} value={c.name}>{c.flag} {c.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('common.your_project')}</h3>
                        <div className="form-group">
                            <label>{t('subscription_belgique.company_type_label')} *</label>
                            <select name="company_type" value={formData.company_type} onChange={handleChange} required>
                                <option value="">{t('common.choose_option')}</option>
                                {companyTypes.map((type, index) => (
                                    <option key={index} value={type}>{type}</option>
                                ))}
                            </select>
                        </div>
                        <div className="form-group">
                            <label>{t('common.additional_notes')}</label>
                            <textarea name="additional_notes" value={formData.additional_notes} onChange={handleChange} rows={4} placeholder={t('common.additional_notes_placeholder')}></textarea>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? t('common.sending') : t('common.submit_request')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default SubscriptionBelgique;
