import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminExpertCalls.css';

interface ExpertCallRequest {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    call_date: string;
    call_time: string;
    is_client: string;
    call_object: string;
    created_at: string;
}

const AdminExpertCalls: React.FC = () => {
    useDocumentTitle('Appels Experts - Admin');
    const [calls, setCalls] = useState<ExpertCallRequest[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const navigate = useNavigate();

    const fetchCalls = async (page: number) => {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/expert-calls?page=${page}&limit=10`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Erreur lors du chargement des appels experts');
            }

            const result = await response.json();
            setCalls(result.data);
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
        fetchCalls(currentPage);
    }, [currentPage]);

    if (loading) return <div className="admin-loading">Chargement des appels...</div>;
    if (error) return <div className="admin-error">{error}</div>;

    return (
        <div className="admin-ec-container fade-in-up">
            <div className="admin-ec-header">
                <h2>Réservations d'Appels Experts</h2>
                <span className="ec-count">{totalCount} réservation(s) au total</span>
            </div>

            {calls.length === 0 ? (
                <p className="no-ec">Aucune réservation pour le moment.</p>
            ) : (
                <>
                    <div className="ec-list">
                        {calls.map((call) => (
                            <div key={call.id} className="ec-card">
                                <div className="ec-card-header">
                                    <div className="ec-subject">
                                        <h4>{call.first_name} {call.last_name}</h4>
                                        <span className="ec-date">
                                            Soumis le {new Date(call.created_at).toLocaleDateString('fr-FR', {
                                                day: '2-digit', month: '2-digit', year: 'numeric'
                                            })}
                                        </span>
                                    </div>
                                    <div className="ec-time-badge">
                                        {new Date(call.call_date).toLocaleDateString('fr-FR', {
                                            weekday: 'long', day: 'numeric', month: 'long'
                                        })} à {call.call_time.replace(':', 'h')}
                                    </div>
                                </div>

                                <div className="ec-info-grid">
                                    <div className="info-item">
                                        <strong>Email:</strong> <a href={`mailto:${call.email}`}>{call.email}</a>
                                    </div>
                                    <div className="info-item">
                                        <strong>Tel:</strong> <a href={`tel:${call.phone}`}>{call.phone}</a>
                                    </div>
                                    <div className="info-item full-width">
                                        <strong>Statut client:</strong> {call.is_client}
                                    </div>
                                </div>

                                {call.call_object && (
                                    <div className="ec-notes">
                                        <strong>Objet de l'appel :</strong>
                                        <p>{call.call_object}</p>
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

export default AdminExpertCalls;
