import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdMessage, MdPeople, MdFactCheck, MdPhoneInTalk, MdVisibility, MdCardMembership, MdOutlineWorkspacePremium } from 'react-icons/md';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminStat.css';

const AdminStat: React.FC = () => {
    useDocumentTitle('Statistiques - Admin');
    const [summary, setSummary] = useState({ users: 0, messages: 0, expert_calls: 0, verifications: 0, subscriptions_uk: 0, subscriptions_be: 0, total_views: 0 });
    const [pageViews, setPageViews] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('token');
            if (!token) return;

            try {
                const [summaryRes, viewsRes] = await Promise.all([
                    fetch('/api/stats/dashboard-summary', { headers: { 'Authorization': `Bearer ${token}` } }),
                    fetch('/api/stats/page-views', { headers: { 'Authorization': `Bearer ${token}` } })
                ]);

                if (summaryRes.status === 401 || viewsRes.status === 401) {
                    localStorage.removeItem('token');
                    navigate('/login');
                    return;
                }

                if (!summaryRes.ok || !viewsRes.ok) {
                    throw new Error('Erreur lors de la récupération des données');
                }

                const summaryData = await summaryRes.json();
                const viewsData = await viewsRes.json();

                setSummary(summaryData);
                setPageViews(viewsData);
            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [navigate]);

    if (loading) return <div className="admin-loading">Chargement des statistiques...</div>;
    if (error) return <div className="admin-error">{error}</div>;

    return (
        <div className="admin-stat-container fade-in-up">
            <h2>Tableau de Bord</h2>
            <div className="stat-cards">
                <div className="stat-card shadow-lg">
                    <MdVisibility className="stat-icon" style={{ color: 'var(--accent-green)' }} />
                    <div className="stat-info">
                        <h3>Vues Totales</h3>
                        <p className="stat-number">{summary.total_views}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdPeople className="stat-icon" style={{ color: 'var(--primary-blue)' }} />
                    <div className="stat-info">
                        <h3>Utilisateurs</h3>
                        <p className="stat-number">{summary.users}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdMessage className="stat-icon" style={{ color: 'var(--accent-orange)' }} />
                    <div className="stat-info">
                        <h3>Messages Contact</h3>
                        <p className="stat-number">{summary.messages}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdFactCheck className="stat-icon" style={{ color: 'var(--accent-purple)' }} />
                    <div className="stat-info">
                        <h3>Vérifications</h3>
                        <p className="stat-number">{summary.verifications}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdCardMembership className="stat-icon" style={{ color: 'var(--accent-blue)' }} />
                    <div className="stat-info">
                        <h3>Souscription UK</h3>
                        <p className="stat-number">{summary.subscriptions_uk}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdOutlineWorkspacePremium className="stat-icon" style={{ color: 'var(--accent-blue)' }} />
                    <div className="stat-info">
                        <h3>Souscription BE</h3>
                        <p className="stat-number">{summary.subscriptions_be}</p>
                    </div>
                </div>
                <div className="stat-card shadow-lg">
                    <MdPhoneInTalk className="stat-icon" style={{ color: 'var(--accent-red)' }} />
                    <div className="stat-info">
                        <h3>Appels Experts</h3>
                        <p className="stat-number">{summary.expert_calls}</p>
                    </div>
                </div>
            </div>

            <div className="page-views-section mt-12 card-glass">
                <h3>Vues par Page Détaillées</h3>
                <div className="page-views-table-wrapper">
                    <table className="page-views-table">
                        <thead>
                            <tr>
                                <th>Page</th>
                                <th>Vues</th>
                                <th>Dernière Vue</th>
                            </tr>
                        </thead>
                        <tbody>
                            {pageViews.map((pv: any) => (
                                <tr key={pv.id}>
                                    <td className="page-path">{pv.page_path}</td>
                                    <td className="view-count">
                                        <span className="badge-view">{pv.view_count}</span>
                                    </td>
                                    <td className="last-viewed">{new Date(pv.last_viewed).toLocaleString('fr-FR')}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminStat;
