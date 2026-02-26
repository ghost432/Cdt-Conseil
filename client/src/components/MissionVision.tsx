import React from 'react';
import { useTranslation } from 'react-i18next';
import './MissionVision.css';
import { MdFlag, MdVisibility } from 'react-icons/md';

const MissionVision: React.FC = () => {
    const { t } = useTranslation();

    return (
        <section className="mission-vision">
            <div className="container">
                <div className="mission-vision-grid">
                    <div className="mission-card fade-in-up">
                        <div className="card-header">
                            <MdFlag className="card-icon" />
                            <h3>{t('mission_vision.mission_title')}</h3>
                        </div>
                        <p>{t('mission_vision.mission_text')}</p>
                    </div>
                    <div className="mission-card fade-in-up" style={{ animationDelay: '0.2s' }}>
                        <div className="card-header">
                            <MdVisibility className="card-icon" />
                            <h3>{t('mission_vision.vision_title')}</h3>
                        </div>
                        <p>{t('mission_vision.vision_text')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MissionVision;
