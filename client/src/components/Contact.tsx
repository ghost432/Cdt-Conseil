import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Contact.css';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import PhoneInput from 'react-phone-number-input';
import 'react-phone-number-input/style.css';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

const Contact: React.FC = () => {
    const { t } = useTranslation();
    const [formData, setFormData] = useState({ first_name: '', last_name: '', phone: '', email: '', subject: '', message: '' });
    const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
    const [errorMessage, setErrorMessage] = useState('');
    const navigate = useNavigate();

    useDocumentTitle(
        t('header.contact'),
        'Contactez Cdt-Conseil pour toute question relative à la création de votre société à Londres ou en Belgique, ou pour nos services de conseil digital.',
        'contact, Cdt-Conseil, création société, conseil, Londres, Belgique, digital'
    );

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus('loading');
        setErrorMessage('');

        try {
            const res = await fetch('/api/messages', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || t('contact.error_send'));
            }

            setStatus('success');
            setFormData({ first_name: '', last_name: '', phone: '', email: '', subject: '', message: '' });

            await Swal.fire({
                title: t('contact.success_title'),
                text: t('contact.success_text'),
                icon: 'success',
                confirmButtonText: t('contact.back_home'),
                confirmButtonColor: '#010CDA'
            });
            navigate('/');
        } catch (err: any) {
            setStatus('error');
            setErrorMessage(err.message);
        }
    };

    return (
        <div className="contact-page">
            <div className="contact-header fade-in-down">
                <h1>{t('contact.title')}</h1>
                <p>{t('contact.subtitle')}</p>
            </div>

            <div className="container contact-content">
                <div className="contact-info fade-in-up">
                    <div className="info-card">
                        <MdLocationOn className="info-icon" />
                        <h3>{t('contact.office')}</h3>
                        <p>207 Regent Street<br />LONDON W1B 3HH<br />United Kingdom</p>
                    </div>
                    <div className="info-card">
                        <MdPhone className="info-icon" />
                        <h3>{t('contact.phone_title')}</h3>
                        <p>+33 7 66 39 09 92</p>
                    </div>
                    <div className="info-card">
                        <MdEmail className="info-icon" />
                        <h3>{t('contact.email_title')}</h3>
                        <p>contact@cdt-conseil.eu</p>
                    </div>
                </div>

                <div className="contact-form-container fade-in-up">
                    {status === 'error' && (
                        <div className="form-error-msg">
                            {errorMessage}
                        </div>
                    )}
                    <form className="contact-form" onSubmit={handleSubmit}>
                        <div className="form-row">
                            <div className="form-group">
                                <label htmlFor="first_name">{t('contact.first_name')}</label>
                                <input type="text" id="first_name" placeholder={t('contact.placeholder_first')} required value={formData.first_name} onChange={handleChange} />
                            </div>
                            <div className="form-group">
                                <label htmlFor="last_name">{t('contact.last_name')}</label>
                                <input type="text" id="last_name" placeholder={t('contact.placeholder_last')} required value={formData.last_name} onChange={handleChange} />
                            </div>
                        </div>
                        <div className="form-group">
                            <label htmlFor="phone">{t('contact.phone')}</label>
                            <PhoneInput
                                defaultCountry="FR"
                                id="phone"
                                placeholder={t('contact.placeholder_phone')}
                                required
                                value={formData.phone}
                                onChange={(value) => setFormData({ ...formData, phone: value || '' })}
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">{t('contact.email')}</label>
                            <input type="email" id="email" placeholder={t('contact.placeholder_email')} required value={formData.email} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="subject">{t('contact.form_subject')}</label>
                            <input type="text" id="subject" placeholder={t('contact.form_subject_placeholder')} required value={formData.subject} onChange={handleChange} />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">{t('contact.form_message')}</label>
                            <textarea id="message" rows={5} placeholder={t('contact.form_message_placeholder')} required value={formData.message} onChange={handleChange}></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary" disabled={status === 'loading'}>
                            {status === 'loading' ? t('contact.sending') : t('contact.send')}
                        </button>
                    </form>
                </div>
            </div>

            <div className="map-container fade-in-up">
                <iframe
                    title="Cdt-Conseil Location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2483.2185565355153!2d-0.14321048422851562!3d51.51268497963574!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x487604d502268421%3A0x6a7d62889992f993!2s207%20Regent%20St%2C%20London%20W1B%203HH%2C%20UK!5e0!3m2!1sen!2sfr!4v1703080000000!5m2!1sen!2sfr"
                    width="100%"
                    height="450"
                    style={{ border: 0, borderRadius: '10px' }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>
        </div>
    );
};

export default Contact;
