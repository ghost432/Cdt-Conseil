import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTranslation } from 'react-i18next';
import './Verification.css';

const Verification: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('verification.title'),
        'Demandez une vérification gratuite de votre projet de création ou transfert de société. Cdt-Conseil analyse la faisabilité de votre projet.',
        'vérification entreprise, analyse projet, création société, transfert siège, Cdt-Conseil, faisabilité'
    );
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        legal_form: '',
        company_name: '',
        siret: '',
        no_legal_proc: '',
        collective_proc: '',
        radical_target: '',
        planned_date: '',
        confidentiality_agreed: false
    });

    const [files, setFiles] = useState<{ [key: string]: File | null }>({
        kbis: null,
        statuts: null,
        id_proof: null
    });

    const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        if (type === 'checkbox') {
            const checked = (e.target as HTMLInputElement).checked;
            setFormData(prev => ({ ...prev, [name]: checked }));
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, files: selectedFiles } = e.target;
        if (selectedFiles && selectedFiles.length > 0) {
            setFiles(prev => ({ ...prev, [name]: selectedFiles[0] }));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: '' });

        const data = new FormData();
        Object.entries(formData).forEach(([key, value]) => {
            data.append(key, value.toString());
        });

        Object.entries(files).forEach(([key, file]) => {
            if (file) data.append(key, file);
        });

        try {
            const response = await fetch('/api/verifications', {
                method: 'POST',
                body: data
            });

            if (response.ok) {
                window.alert(t('expert_call.alert_success'));
                navigate('/');
            } else {
                const err = await response.json();
                setStatus({ type: 'error', message: err.error || t('expert_call.alert_error') });
            }
        } catch (error) {
            setStatus({ type: 'error', message: t('expert_call.alert_conn_error') });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="verification-page fade-in-up">
            <div className="container">
                <div className="verification-header">
                    <h1>{t('verification.title')}</h1>
                    <p>{t('verification.subtitle')}</p>
                </div>

                <form className="verification-form" onSubmit={handleSubmit}>
                    {status.type && (
                        <div className={`alert alert-${status.type}`}>
                            {status.message}
                        </div>
                    )}

                    <div className="form-section">
                        <h3>{t('verification.section_personal')}</h3>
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
                                <label>{t('verification.form_phone')} *</label>
                                <input type="text" name="phone" value={formData.phone} onChange={handleChange} required />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('verification.section_company')}</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>{t('verification.form_legal_form')}</label>
                                <input type="text" name="legal_form" value={formData.legal_form} onChange={handleChange} placeholder={t('verification.form_legal_form_placeholder')} />
                            </div>
                            <div className="form-group">
                                <label>{t('verification.form_company_name')}</label>
                                <input type="text" name="company_name" value={formData.company_name} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label>{t('verification.form_siret')}</label>
                                <input type="text" name="siret" value={formData.siret} onChange={handleChange} />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('verification.section_docs')}</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>{t('verification.form_kbis')}</label>
                                <input type="file" name="kbis" onChange={handleFileChange} accept=".pdf,.jpg,.png" />
                            </div>
                            <div className="form-group">
                                <label>{t('verification.form_statuts')}</label>
                                <input type="file" name="statuts" onChange={handleFileChange} accept=".pdf,.jpg,.png" />
                            </div>
                            <div className="form-group">
                                <label>{t('verification.form_id')}</label>
                                <input type="file" name="id_proof" onChange={handleFileChange} accept=".pdf,.jpg,.png" />
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('verification.section_legal')}</h3>
                        <div className="form-group">
                            <label>{t('verification.form_no_legal_proc')}</label>
                            <div className="radio-group">
                                <label><input type="radio" name="no_legal_proc" value="Oui" onChange={handleChange} checked={formData.no_legal_proc === 'Oui'} /> {t('common.yes') || 'Oui'}</label>
                                <label><input type="radio" name="no_legal_proc" value="Non" onChange={handleChange} checked={formData.no_legal_proc === 'Non'} /> {t('common.no') || 'Non'}</label>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>{t('verification.form_collective_proc')}</label>
                            <div className="radio-group">
                                <label><input type="radio" name="collective_proc" value="Oui" onChange={handleChange} checked={formData.collective_proc === 'Oui'} /> {t('common.yes') || 'Oui'}</label>
                                <label><input type="radio" name="collective_proc" value="Non" onChange={handleChange} checked={formData.collective_proc === 'Non'} /> {t('common.no') || 'Non'}</label>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>{t('verification.form_target')}</label>
                            <select name="radical_target" value={formData.radical_target} onChange={handleChange}>
                                <option value="">{t('verification.form_target_placeholder')}</option>
                                <option value="Radier and stop">{t('verification.target_close')}</option>
                                <option value="Radier and continue">{t('verification.target_holding')}</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label>{t('verification.form_planned_date')}</label>
                            <input type="text" name="planned_date" value={formData.planned_date} onChange={handleChange} placeholder="dd/mm/yyyy" />
                        </div>
                    </div>

                    <div className="form-group checkbox-group">
                        <label className="checkbox-label">
                            <input type="checkbox" name="confidentiality_agreed" checked={formData.confidentiality_agreed} onChange={handleChange} required />
                            <span>{t('verification.form_privacy_agree')}<Link to="/politique-de-confidentialite" target="_blank" rel="noopener noreferrer">{t('verification.privacy_policy_link')}</Link>)</span>
                        </label>
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? t('common.loading') : t('verification.request_verification')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Verification;
