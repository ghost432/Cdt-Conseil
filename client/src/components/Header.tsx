import React, { useState, useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { MdDarkMode, MdLightMode, MdMenu, MdClose, MdLanguage } from 'react-icons/md';
import { useTranslation } from 'react-i18next';
import './Header.css';

const Header: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [isScrolled, setIsScrolled] = useState(false);
    const [isDarkMode, setIsDarkMode] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [showLangMenu, setShowLangMenu] = useState(false);

    useEffect(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
            setIsDarkMode(true);
            document.documentElement.setAttribute('data-theme', 'dark');
        }

        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleTheme = () => {
        const newTheme = !isDarkMode ? 'dark' : 'light';
        setIsDarkMode(!isDarkMode);
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    };

    const toggleMenu = () => {
        setIsMenuOpen(!isMenuOpen);
    };

    const closeMenu = () => {
        if (isMenuOpen) setIsMenuOpen(false);
        setShowLangMenu(false);
    };

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        setShowLangMenu(false);
    };

    return (
        <header className={`header ${isScrolled ? 'scrolled glass' : ''}`}>
            <div className="container header-content">
                <Link to="/" className="logo" onClick={closeMenu}>
                    <img src="/logo-cdt.png" alt="CDT CONSEIL" />
                </Link>

                <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
                    <ul>
                        <li><NavLink to="/" end onClick={closeMenu}>{t('header.home')}</NavLink></li>
                        <li><NavLink to="/creer-une-societe" onClick={closeMenu}>{t('header.create_company')}</NavLink></li>
                        <li><NavLink to="/transfert-de-siege" onClick={closeMenu}>{t('header.transfer_seat')}</NavLink></li>
                        <li><NavLink to="/creer-une-societe-en-belgique" onClick={closeMenu}>{t('header.belgium_company')}</NavLink></li>

                        <li><NavLink to="/contact" onClick={closeMenu}>{t('header.contact')}</NavLink></li>
                    </ul>
                </nav>

                <div className="header-actions">
                    <div className="lang-switcher">
                        <button className="theme-toggle" onClick={() => setShowLangMenu(!showLangMenu)} aria-label="Switch language">
                            <MdLanguage />
                            <span style={{ fontSize: '12px', marginLeft: '5px', fontWeight: 'bold' }}>{i18n.language.toUpperCase()}</span>
                        </button>
                        {showLangMenu && (
                            <div className="lang-dropdown">
                                <button onClick={() => changeLanguage('fr')}>🇫🇷 FR</button>
                                <button onClick={() => changeLanguage('en')}>🇬🇧 EN</button>
                            </div>
                        )}
                    </div>

                    <Link to="/appel-telephonique-avec-un-expert" className="btn btn-primary btn-sm header-cta" style={{ marginRight: '15px', padding: '8px 15px', fontSize: '14px' }}>
                        {t('header.expert_call')}
                    </Link>
                    <button className="theme-toggle" onClick={() => { toggleTheme(); closeMenu(); }} aria-label="Toggle dark mode">
                        {isDarkMode ? <MdLightMode /> : <MdDarkMode />}
                    </button>
                    <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle mobile menu">
                        {isMenuOpen ? <MdClose /> : <MdMenu />}
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;
