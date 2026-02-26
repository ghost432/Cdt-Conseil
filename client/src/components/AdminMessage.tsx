import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdCheckCircle } from 'react-icons/md';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminMessage.css';

interface Message {
    id: number;
    first_name: string;
    last_name: string;
    phone: string;
    email: string;
    subject: string;
    content: string;
    is_read: boolean;
    created_at: string;
}

const AdminMessage: React.FC = () => {
    useDocumentTitle('Messages - Admin');
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalMessages, setTotalMessages] = useState(0); // Kept this line
    const navigate = useNavigate(); // Added this line

    const fetchMessages = async (currentPage: number) => {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/messages?page=${currentPage}&limit=20`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Erreur lors du chargement des messages'); // Modified error message
            }

            const data = await response.json();
            setMessages(data.data);
            setTotalPages(data.totalPages);
            setTotalMessages(data.total);
            setPage(data.page);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchMessages(page);
    }, [page]);

    const handleMarkAsRead = async (id: number) => {
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/messages/${id}/read`, {
                method: 'PUT',
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                localStorage.removeItem('user');
                navigate('/login');
                return;
            }

            if (response.ok) {
                // Update local state to reflect change without refetching immediately
                setMessages(messages.map(msg =>
                    msg.id === id ? { ...msg, is_read: true } : msg
                ));
            }
        } catch (err) {
            console.error("Error marking message as read", err);
        }
    };

    if (loading && messages.length === 0) return <div className="admin-loading">Chargement des messages...</div>;
    if (error) return <div className="admin-error">{error}</div>;

    return (
        <div className="admin-message-container fade-in-up">
            <div className="admin-message-header">
                <h2>Historique des Messages</h2>
                <span className="message-count">{totalMessages} message(s) au total</span>
            </div>

            {messages.length === 0 ? (
                <p className="no-messages">Aucun message pour le moment.</p>
            ) : (
                <div className="messages-list">
                    {messages.map((message) => (
                        <div key={message.id} className={`message-card ${message.is_read ? 'read' : 'unread'}`}>
                            <div className="message-card-header">
                                <div className="message-subject">
                                    {!message.is_read && <span className="new-badge">Nouveau</span>}
                                    <h4>{message.subject}</h4>
                                </div>
                                <div className="message-date-actions">
                                    <span className="message-date">
                                        {new Date(message.created_at).toLocaleDateString('fr-FR', {
                                            day: '2-digit', month: '2-digit', year: 'numeric',
                                            hour: '2-digit', minute: '2-digit'
                                        })}
                                    </span>
                                    {!message.is_read && (
                                        <button
                                            className="btn-mark-read"
                                            onClick={() => handleMarkAsRead(message.id)}
                                            title="Marquer comme lu"
                                        >
                                            <MdCheckCircle /> Vu
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="message-sender-info">
                                <strong>{message.first_name} {message.last_name}</strong> •
                                <a href={`mailto:${message.email}`}>{message.email}</a> •
                                <a href={`tel:${message.phone}`}>{message.phone}</a>
                            </div>

                            <div className="message-content-body">
                                <p>{message.content}</p>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {totalPages > 1 && (
                <div className="pagination">
                    <button
                        disabled={page === 1}
                        onClick={() => setPage(p => p - 1)}
                        className="btn-pagination"
                    >
                        Précédent
                    </button>
                    <span className="page-indicator">
                        Page {page} sur {totalPages}
                    </span>
                    <button
                        disabled={page === totalPages}
                        onClick={() => setPage(p => p + 1)}
                        className="btn-pagination"
                    >
                        Suivant
                    </button>
                </div>
            )}
        </div>
    );
};

export default AdminMessage;
