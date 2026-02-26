import React from 'react';
import { Link } from 'react-router-dom';
import { MdEmail, MdPhone, MdLocationOn } from 'react-icons/md';
import { FaFacebookF, FaLinkedinIn } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import './Footer.css';

const Footer: React.FC = () => {
    const { t } = useTranslation();

    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-info">
                    <p><span className="footer-icon"><MdEmail /></span> contact@cdt-conseil.eu</p>
                    <p><span className="footer-icon"><MdPhone /></span> +33 7 66 39 09 92</p>
                    <p><span className="footer-icon"><MdLocationOn /></span> 207 Regent Street LONDON W1B 3HH United Kingdom</p>
                </div>
                <div className="footer-hours">
                    <h3>{t('footer.opening_hours')}</h3>
                    <p>{t('footer.mon_fri')}: 09h00 - 17h00</p>
                    <p>{t('footer.sat')}: 09h00 - 15h00</p>
                </div>
                <div className="footer-social">
                    <a href="#"><FaFacebookF /></a>
                    <a href="#"><FaLinkedinIn /></a>
                </div>
                <div className="footer-bottom">
                    <p>© 2026 Cdt - Conseil. {t('footer.rights')}</p>
                    <div className="footer-legal-links">
                        <Link to="/actus">{t('header.news')}</Link>
                        <span> | </span>
                        <Link to="/politique-de-confidentialite">{t('footer.privacy')}</Link>
                        <span> | </span>
                        <Link to="/conditions-generales">{t('footer.terms')}</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
