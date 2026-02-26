import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdArrowBack } from 'react-icons/md';
import './BlogDetail.css';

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

const BlogDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const { t, i18n } = useTranslation();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const response = await fetch(`/api/posts/${id}`);
                if (response.ok) {
                    const data = await response.json();
                    setPost(data);
                }
            } catch (error) {
                console.error('Error fetching post:', error);
            } finally {
                setLoading(false);
            }
        };
        fetchPost();
    }, [id]);

    useDocumentTitle(
        post ? (i18n.language.startsWith('fr') ? post.title_fr : post.title_en) : t('common.loading'),
        post ? (i18n.language.startsWith('fr') ? post.content_fr.substring(0, 150) + '...' : post.content_en.substring(0, 150) + '...') : '',
        'Cdt-Conseil, blog, article, entrepreneuriat, actualité'
    );

    if (loading) return <div className="blog-loading">{t('common.loading')}</div>;
    if (!post) return <div className="container" style={{ paddingTop: '100px' }}><h2>{t('blog.article_not_found')}</h2><Link to="/actus">{t('blog.back_to_news')}</Link></div>;

    const isFrench = i18n.language.startsWith('fr');
    const title = isFrench ? post.title_fr : post.title_en;
    const content = isFrench ? post.content_fr : post.content_en;

    return (
        <div className="blog-detail-page">
            <div className="container">
                <Link to="/actus" className="back-link">
                    <MdArrowBack /> {t('blog.back_to_news')}
                </Link>

                <article className="blog-article glass">
                    <div className="article-header">
                        <h1>{title}</h1>
                        <div className="article-meta">
                            <span>{t('blog.by')} {post.author}</span>
                            <span> | </span>
                            <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        </div>
                    </div>

                    {post.image_url && (
                        <div className="article-image">
                            <img src={post.image_url} alt={title} />
                        </div>
                    )}

                    <div className="article-content">
                        {content ? content.split('\n').map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        )) : <p>{t('blog.no_articles')}</p>}
                    </div>
                </article>
            </div>
        </div>
    );
};

export default BlogDetail;
