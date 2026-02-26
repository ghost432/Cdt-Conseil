import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdVisibility, MdVisibilityOff } from 'react-icons/md';
import './Auth.css';

const Register: React.FC = () => {
    const { t } = useTranslation();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useDocumentTitle(t('auth.register_title'));

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            return setError(t('auth.passwords_not_match'));
        }

        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (!res.ok) {
                throw new Error(data.error || t('auth.register_failed'));
            }

            // Successfully registered, now login automatically
            const loginRes = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const loginData = await loginRes.json();

            if (loginRes.ok) {
                localStorage.setItem('token', loginData.token);
                localStorage.setItem('user', JSON.stringify(loginData.user));
                navigate('/');
            } else {
                navigate('/login');
            }

        } catch (err: any) {
            setError(err.message);
        }
    };

    return (
        <div className="auth-page fade-in-up">
            <div className="auth-container">
                <h2>{t('auth.register_title')}</h2>
                {error && <div className="auth-error">{error}</div>}
                <form onSubmit={handleRegister} className="auth-form">
                    <div className="form-group">
                        <label>{t('auth.email')}</label>
                        <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>
                    <div className="form-group">
                        <label>{t('auth.password')}</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showPassword ? "text" : "password"}
                                required
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="btn-visibility"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label={showPassword ? t('auth.hide_password') : t('auth.show_password')}
                            >
                                {showPassword ? <MdVisibilityOff /> : <MdVisibility />}
                            </button>
                        </div>
                    </div>
                    <div className="form-group">
                        <label>{t('auth.confirm_password')}</label>
                        <div className="password-input-wrapper">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                required
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="btn-visibility"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                aria-label={showConfirmPassword ? t('auth.hide_password') : t('auth.show_password')}
                            >
                                {showConfirmPassword ? <MdVisibilityOff /> : <MdVisibility />}
                            </button>
                        </div>
                    </div>
                    <button type="submit" className="btn btn-primary">{t('auth.register_btn')}</button>
                </form>
                <div className="auth-links">
                    <p>{t('auth.have_account')} <a href="/login">{t('auth.login_title')}</a></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
