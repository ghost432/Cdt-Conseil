import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export const useDocumentTitle = (title: string, description?: string, keywords?: string) => {
    const location = useLocation();

    useEffect(() => {
        const fullTitle = `${title} | Cdt-Conseil`;
        document.title = fullTitle;

        // Meta Description
        let metaDescription = document.querySelector('meta[name="description"]');
        if (!metaDescription) {
            metaDescription = document.createElement('meta');
            metaDescription.setAttribute('name', 'description');
            document.head.appendChild(metaDescription);
        }
        metaDescription.setAttribute('content', description || 'Cdt-Conseil - Expert en transformation digitale et création de société.');

        // Meta Keywords
        let metaKeywords = document.querySelector('meta[name="keywords"]');
        if (!metaKeywords) {
            metaKeywords = document.createElement('meta');
            metaKeywords.setAttribute('name', 'keywords');
            document.head.appendChild(metaKeywords);
        }
        metaKeywords.setAttribute('content', keywords || 'conseil, digital, creation societe, londres, belgique');

        // Track Page View
        const trackView = async () => {
            try {
                await fetch('/api/stats/track', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ path: location.pathname })
                });
            } catch (err) {
                console.error('Failed to track page view:', err);
            }
        };

        trackView();
    }, [title, description, keywords, location.pathname]);
};
