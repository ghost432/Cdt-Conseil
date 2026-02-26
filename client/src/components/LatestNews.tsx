import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import './LatestNews.css';

interface Post {
    id: number;
    title_fr: string;
    title_en: string;
    content_fr: string;
    content_en: string;
    author: string;
    image_url: string;
    created_at: string;
}

const LatestNews: React.FC = () => {
    const { t, i18n } = useTranslation();
    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('/api/posts');
                if (response.ok) {
                    const data = await response.json();
                    setPosts(data.slice(0, 3)); // Only the latest 3
                }
            } catch (error) {
                console.error('Error fetching latest news:', error);
            }
        };
        fetchPosts();
    }, []);

    if (posts.length === 0) return null;

    return (
        <section id="actus" className="latest-news">
            <div className="container">
                <div className="section-header">
                    <span className="badge">{t('header.news')}</span>
                    <h2>{t('blog.latest_news')}</h2>
                </div>

                <div className="news-grid">
                    {posts.map(post => {
                        const isFrench = i18n.language.startsWith('fr');
                        const title = isFrench ? post.title_fr : post.title_en;
                        const excerpt = isFrench ? post.content_fr : post.content_en;
                        return (
                            <Link to={`/actus/${post.id}`} key={post.id} className="news-card glass">
                                <div className="news-card-img">
                                    <img src={post.image_url || 'https://via.placeholder.com/400x250'} alt={title} />
                                </div>
                                <div className="news-card-content">
                                    <span className="date">{new Date(post.created_at).toLocaleDateString()}</span>
                                    <h3>{title}</h3>
                                    <p>{excerpt.substring(0, 100)}...</p>
                                    <span className="read-more-btn">{t('blog.read_more')} →</span>
                                </div>
                            </Link>
                        );
                    })}
                </div>

                <div className="view-all-container">
                    <Link to="/actus" className="btn btn-secondary">{t('blog.view_all')}</Link>
                </div>
            </div>
        </section>
    );
};

export default LatestNews;
