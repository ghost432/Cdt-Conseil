import React, { useState, useEffect } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { MdAdd, MdDelete, MdEdit, MdClose } from 'react-icons/md';
import './AdminBlog.css';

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

const AdminBlog: React.FC = () => {
    useDocumentTitle('Gestion du Blog - Admin');
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [posts, setPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [editingPost, setEditingPost] = useState<Post | null>(null);
    const [formData, setFormData] = useState({
        title_fr: '',
        title_en: '',
        content_fr: '',
        content_en: '',
        author: 'Admin',
        image_url: ''
    });

    const fetchPosts = async () => {
        setLoading(true);
        try {
            const response = await fetch('/api/posts');
            if (!response.ok) throw new Error('Erreur lors de la récupération des articles');
            const data = await response.json();
            setPosts(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPosts();
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const token = localStorage.getItem('token');
        if (!token) return;

        const url = editingPost ? `/api/posts/${editingPost.id}` : '/api/posts';
        const method = editingPost ? 'PUT' : 'POST';

        const data = new FormData();
        data.append('title_fr', formData.title_fr);
        data.append('title_en', formData.title_en);
        data.append('content_fr', formData.content_fr);
        data.append('content_en', formData.content_en);
        data.append('author', formData.author);

        if (selectedFile) {
            data.append('image', selectedFile);
        } else {
            data.append('image_url', formData.image_url);
        }

        try {
            const response = await fetch(url, {
                method,
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                body: data
            });

            if (response.ok) {
                setShowForm(false);
                setEditingPost(null);
                setSelectedFile(null);
                setImagePreview(null);
                setFormData({ title_fr: '', title_en: '', content_fr: '', content_en: '', author: 'Admin', image_url: '' });
                fetchPosts();
            } else {
                const result = await response.json();
                alert(result.error || 'Erreur lors de l’enregistrement');
            }
        } catch (err) {
            alert('Erreur de réseau');
        }
    };

    const handleEdit = (post: Post) => {
        setEditingPost(post);
        setFormData({
            title_fr: post.title_fr,
            title_en: post.title_en,
            content_fr: post.content_fr,
            content_en: post.content_en,
            author: post.author,
            image_url: post.image_url
        });
        setImagePreview(post.image_url);
        setShowForm(true);
    };

    const handleDelete = async (id: number) => {
        if (!window.confirm('Voulez-vous vraiment supprimer cet article ?')) return;
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/posts/${id}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.ok) {
                fetchPosts();
            } else {
                alert('Erreur lors de la suppression');
            }
        } catch (err) {
            alert('Erreur de réseau');
        }
    };

    if (loading && posts.length === 0) return <div className="admin-loading">Chargement du blog...</div>;

    return (
        <div className="admin-blog-container fade-in-up">
            <div className="admin-blog-header">
                <h2>Gestion du Blog / Actualités</h2>
                <button className="btn btn-primary" onClick={() => {
                    setShowForm(true);
                    setEditingPost(null);
                    setSelectedFile(null);
                    setImagePreview(null);
                    setFormData({ title_fr: '', title_en: '', content_fr: '', content_en: '', author: 'Admin', image_url: '' });
                }}>
                    <MdAdd /> Ajouter un article
                </button>
            </div>

            {error && <div className="admin-error">{error}</div>}

            {showForm && (
                <div className="blog-form-overlay">
                    <div className="blog-form-card">
                        <div className="form-header">
                            <h3>{editingPost ? 'Modifier l’article' : 'Nouvel Article'}</h3>
                            <button className="close-btn" onClick={() => setShowForm(false)}><MdClose /></button>
                        </div>
                        <form onSubmit={handleSubmit} className="blog-form">
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Titre (Fançais)</label>
                                    <input type="text" name="title_fr" value={formData.title_fr} onChange={handleChange} required />
                                </div>
                                <div className="form-group">
                                    <label>Title (English)</label>
                                    <input type="text" name="title_en" value={formData.title_en} onChange={handleChange} required />
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="form-group">
                                    <label>Image (Upload ou URL)</label>
                                    <div className="image-upload-wrapper">
                                        <input type="file" accept="image/*" onChange={handleFileChange} className="file-input" />
                                        {imagePreview && (
                                            <div className="image-preview-admin">
                                                <img src={imagePreview} alt="Preview" />
                                            </div>
                                        )}
                                        <input
                                            type="text"
                                            name="image_url"
                                            value={formData.image_url}
                                            onChange={handleChange}
                                            placeholder="Ou entrez une URL https://..."
                                            className="url-input"
                                        />
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Auteur</label>
                                    <input type="text" name="author" value={formData.author} onChange={handleChange} />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Contenu (Français)</label>
                                <textarea name="content_fr" value={formData.content_fr} onChange={handleChange} rows={6} required></textarea>
                            </div>
                            <div className="form-group">
                                <label>Content (English)</label>
                                <textarea name="content_en" value={formData.content_en} onChange={handleChange} rows={6} required></textarea>
                            </div>
                            <button type="submit" className="btn btn-primary btn-block">
                                {editingPost ? 'Mettre à jour' : 'Publier'}
                            </button>
                        </form>
                    </div>
                </div>
            )}

            <div className="posts-list">
                {posts.map(post => (
                    <div key={post.id} className="post-admin-card">
                        <div className="post-admin-img">
                            <img src={post.image_url || 'https://via.placeholder.com/150'} alt={post.title_fr} />
                        </div>
                        <div className="post-admin-info">
                            <h4>{post.title_fr}</h4>
                            <p className="post-meta">Par {post.author} | {new Date(post.created_at).toLocaleDateString()}</p>
                            <p className="post-excerpt">{post.content_fr.substring(0, 100)}...</p>
                        </div>
                        <div className="post-admin-actions">
                            <button className="action-btn edit" onClick={() => handleEdit(post)}><MdEdit /></button>
                            <button className="action-btn delete" onClick={() => handleDelete(post.id)}><MdDelete /></button>
                        </div>
                    </div>
                ))}
                {posts.length === 0 && <p className="no-data">Aucun article publié pour le moment.</p>}
            </div>
        </div>
    );
};

export default AdminBlog;
