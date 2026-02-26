import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminSubscriptionBelgique.css';

interface Subscription {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    street: string;
    city: string;
    postal_code: string;
    country: string;
    company_type: string;
    additional_notes: string;
    created_at: string;
}

const AdminSubscriptionBelgique: React.FC = () => {
    useDocumentTitle('Souscriptions Belgique - Admin');
    const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const navigate = useNavigate();

    const fetchSubscriptions = async (page: number) => {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/subscriptions-belgique?page=${page}&limit=10`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Erreur lors du chargement des souscriptions');
            }

            const result = await response.json();
            setSubscriptions(result.data);
            setTotalCount(result.total);
            setTotalPages(result.totalPages);
            setCurrentPage(result.page);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchSubscriptions(currentPage);
    }, [currentPage]);

    if (loading) return <div className="admin-loading">Chargement des souscriptions...</div>;
    if (error) return <div className="admin-error">{error}</div>;

    return (
        <div className="admin-sb-container fade-in-up">
            <div className="admin-sb-header">
                <h2>Demandes Souscriptions Belgique</h2>
                <span className="sb-count">{totalCount} demande(s) au total</span>
            </div>

            {subscriptions.length === 0 ? (
                <p className="no-sb">Aucune demande pour le moment.</p>
            ) : (
                <>
                    <div className="sb-list">
                        {subscriptions.map((sub) => (
                            <div key={sub.id} className="sb-card">
                                <div className="sb-card-header">
                                    <div className="sb-subject">
                                        <h4>{sub.first_name} {sub.last_name}</h4>
                                        <span className="sb-date">
                                            {new Date(sub.created_at).toLocaleDateString('fr-FR', {
                                                day: '2-digit', month: '2-digit', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                    <div className="sb-status-badge">Nouveau</div>
                                </div>

                                <div className="sb-info-grid">
                                    <div className="info-item">
                                        <strong>Email:</strong> <a href={`mailto:${sub.email}`}>{sub.email}</a>
                                    </div>
                                    <div className="info-item">
                                        <strong>Tel:</strong> <a href={`tel:${sub.phone}`}>{sub.phone}</a>
                                    </div>
                                    <div className="info-item full-width">
                                        <strong>Type de société:</strong> {sub.company_type || 'N/A'}
                                    </div>
                                    <div className="info-item full-width">
                                        <strong>Adresse:</strong> {sub.street}, {sub.postal_code} {sub.city}, {sub.country}
                                    </div>
                                </div>

                                {sub.additional_notes && (
                                    <div className="sb-notes">
                                        <strong>Notes supplémentaires :</strong>
                                        <p>{sub.additional_notes}</p>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="admin-pagination">
                            <button
                                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                                disabled={currentPage === 1}
                                className="pagination-btn"
                            >
                                Précédent
                            </button>
                            <span className="page-info">Page {currentPage} sur {totalPages}</span>
                            <button
                                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                                disabled={currentPage === totalPages}
                                className="pagination-btn"
                            >
                                Suivant
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default AdminSubscriptionBelgique;
