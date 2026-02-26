import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useTranslation } from 'react-i18next';
import './ExpertCall.css';

const ExpertCall: React.FC = () => {
    const { t } = useTranslation();
    useDocumentTitle(
        t('header.expert_call'),
        'Planifiez un appel téléphonique avec un expert de Cdt-Conseil pour discuter de votre projet de création de société ou de transformation digitale.',
        'appel expert, conseil création société, Cdt-Conseil, consultation en ligne, rendez-vous expert'
    );
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        phone: '',
        call_date: '',
        call_time: '10:00',
        is_client: t('expert_call.client_no'),
        call_object: ''
    });

    const [status, setStatus] = useState<{ type: 'success' | 'error' | null, message: string }>({ type: null, message: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setStatus({ type: null, message: '' });

        try {
            const response = await fetch('/api/expert-calls', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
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

    // Generate hours for the picker (8h to 19h)
    const hours = Array.from({ length: 12 }, (_, i) => (i + 8).toString().padStart(2, '0'));
    const minutes = ['00', '15', '30', '45'];

    return (
        <div className="expert-call-page fade-in-up">
            <div className="container">
                <div className="expert-header">
                    <h1>{t('expert_call.title')}</h1>
                    <p>{t('expert_call.subtitle')}</p>
                </div>

                <form className="expert-form" onSubmit={handleSubmit}>
                    {status.type && (
                        <div className={`alert alert-${status.type}`}>
                            {status.message}
                        </div>
                    )}

                    <div className="form-section">
                        <h3>{t('expert_call.section_planning')}</h3>
                        <div className="form-grid">
                            <div className="form-group">
                                <label>{t('expert_call.form_date')}</label>
                                <input
                                    type="date"
                                    name="call_date"
                                    value={formData.call_date}
                                    onChange={handleChange}
                                    required
                                    min={new Date().toISOString().split('T')[0]}
                                />
                            </div>
                            <div className="form-group">
                                <label>{t('expert_call.form_time')}</label>
                                <div className="time-select-group">
                                    <select
                                        name="call_time"
                                        value={formData.call_time}
                                        onChange={handleChange}
                                        required
                                    >
                                        {hours.map(h => (
                                            minutes.map(m => (
                                                <option key={`${h}:${m}`} value={`${h}:${m}`}>{h}h{m}</option>
                                            ))
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-section">
                        <h3>{t('expert_call.section_coords')}</h3>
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
                        <h3>{t('expert_call.section_info')}</h3>
                        <div className="form-group">
                            <label>{t('expert_call.form_is_client')}</label>
                            <div className="radio-group horizontal">
                                <label>
                                    <input
                                        type="radio"
                                        name="is_client"
                                        value={t('expert_call.client_yes')}
                                        checked={formData.is_client === t('expert_call.client_yes')}
                                        onChange={handleChange}
                                    />
                                    {t('expert_call.client_yes')}
                                </label>
                                <label>
                                    <input
                                        type="radio"
                                        name="is_client"
                                        value={t('expert_call.client_no')}
                                        checked={formData.is_client === t('expert_call.client_no')}
                                        onChange={handleChange}
                                    />
                                    {t('expert_call.client_no')}
                                </label>
                            </div>
                        </div>
                        <div className="form-group">
                            <label>{t('expert_call.form_object')}</label>
                            <textarea
                                name="call_object"
                                value={formData.call_object}
                                onChange={handleChange}
                                rows={4}
                                placeholder={t('expert_call.form_object_placeholder')}
                            ></textarea>
                        </div>
                    </div>

                    <button type="submit" className="btn btn-primary btn-block" disabled={loading}>
                        {loading ? t('expert_call.booking') : t('expert_call.book')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ExpertCall;
