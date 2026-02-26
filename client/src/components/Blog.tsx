import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './Blog.css';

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

const Blog: React.FC = () => {
    const { t, i18n } = useTranslation();
    useDocumentTitle(
        t('header.news'),
        'Lisez les dernières actualités de Cdt-Conseil sur l\'entrepreneuriat, la création de société à l\'international, et la transformation digitale.',
        'actualités entreprise, blog création société, Cdt-Conseil, conseils entrepreneuriat, fiscalité'
    );
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const response = await fetch('/api/posts');
                if (response.ok) {
                    const data = await response.json();
                    setPosts(data);
                }
            } catch (error) {
                console.error('Error fetching posts:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPosts();
    }, []);

    if (loading) return <div className="blog-loading">Chargement...</div>;

    return (
        <div className="blog-page">
            <section className="blog-hero">
                <div className="container">
                    <h1>{t('header.news')}</h1>
                    <p>{t('blog.hero_subtitle')}</p>
                </div>
            </section>

            <section className="blog-list-section">
                <div className="container">
                    <div className="blog-grid">
                        {posts.map(post => {
                            const isFrench = i18n.language.startsWith('fr');
                            const title = isFrench ? post.title_fr : post.title_en;
                            const excerpt = isFrench ? post.content_fr : post.content_en;
                            return (
                                <Link to={`/actus/${post.id}`} key={post.id} className="blog-card glass">
                                    <div className="blog-card-image">
                                        <img src={post.image_url || 'https://via.placeholder.com/400x250'} alt={title} />
                                    </div>
                                    <div className="blog-card-content">
                                        <div className="blog-card-date">{new Date(post.created_at).toLocaleDateString()}</div>
                                        <h3>{title}</h3>
                                        <p>{excerpt.substring(0, 120)}...</p>
                                        <span className="read-more">{t('blog.read_more')} →</span>
                                    </div>
                                </Link>
                            );
                        })}
                    </div>
                    {posts.length === 0 && (
                        <div className="no-posts">
                            <p>{t('blog.no_articles')}</p>
                        </div>
                    )}
                </div>
            </section>
        </div>
    );
};

export default Blog;
