import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import './WhatsAppButton.css';

const WhatsAppButton: React.FC = () => {
    const { t } = useTranslation();

    return (
        <a
            href="https://wa.me/33766390992"
            className="whatsapp-float shadow-xl"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t('common.chat_whatsapp')}
        >
            <FaWhatsapp className="whatsapp-icon" />
            <span className="whatsapp-text">{t('common.chat_whatsapp')}</span>
        </a>
    );
};

export default WhatsAppButton;
