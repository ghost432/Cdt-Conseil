import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MdFileDownload } from 'react-icons/md';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminVerification.css';

interface Verification {
    id: number;
    first_name: string;
    last_name: string;
    email: string;
    phone: string;
    legal_form: string;
    company_name: string;
    siret: string;
    kbis_path: string;
    statuts_path: string;
    id_proof_path: string;
    no_legal_proc: string;
    collective_proc: string;
    radical_target: string;
    planned_date: string;
    created_at: string;
}

const AdminVerification: React.FC = () => {
    useDocumentTitle('Vérifications - Admin');
    const [verifications, setVerifications] = useState<Verification[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const navigate = useNavigate();

    const fetchVerifications = async (page: number) => {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch(`/api/verifications?page=${page}&limit=10`, {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (response.status === 401 || response.status === 403) {
                localStorage.removeItem('token');
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Erreur lors du chargement des vérifications');
            }

            const result = await response.json();
            setVerifications(result.data);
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
        fetchVerifications(currentPage);
    }, [currentPage]);

    if (loading) return <div className="admin-loading">Chargement des vérifications...</div>;
    if (error) return <div className="admin-error">{error}</div>;

    const getFileUrl = (path: string) => {
        if (!path) return null;
        // The path in DB is 'uploads/verifications/file.pdf'
        // Our server serves /uploads from server/uploads
        return `http://localhost:5004/${path}`;
    };

    return (
        <div className="admin-verification-container fade-in-up">
            <div className="admin-verification-header">
                <h2>Demandes de Vérification</h2>
                <span className="verification-count">{totalCount} demande(s) au total</span>
            </div>

            {verifications.length === 0 ? (
                <p className="no-verifications">Aucune demande pour le moment.</p>
            ) : (
                <>
                    <div className="verifications-list">
                        {verifications.map((v) => (
                            <div key={v.id} className="verification-card">
                                <div className="verification-card-header">
                                    <div className="verification-subject">
                                        <h4>{v.company_name || `${v.first_name} ${v.last_name}`}</h4>
                                        <span className="v-date">
                                            {new Date(v.created_at).toLocaleDateString('fr-FR', {
                                                day: '2-digit', month: '2-digit', year: 'numeric',
                                                hour: '2-digit', minute: '2-digit'
                                            })}
                                        </span>
                                    </div>
                                    <div className="v-status-badge">Nouveau</div>
                                </div>

                                <div className="verification-info-grid">
                                    <div className="info-item">
                                        <strong>Contact:</strong> {v.first_name} {v.last_name}
                                    </div>
                                    <div className="info-item">
                                        <strong>Email:</strong> <a href={`mailto:${v.email}`}>{v.email}</a>
                                    </div>
                                    <div className="info-item">
                                        <strong>Tel:</strong> <a href={`tel:${v.phone}`}>{v.phone}</a>
                                    </div>
                                    <div className="info-item">
                                        <strong>Forme:</strong> {v.legal_form || 'N/A'}
                                    </div>
                                    <div className="info-item">
                                        <strong>SIRET:</strong> {v.siret || 'N/A'}
                                    </div>
                                    <div className="info-item">
                                        <strong>Objectif:</strong> {v.radical_target || 'N/A'}
                                    </div>
                                </div>

                                <div className="v-details-extra">
                                    <p><strong>Pas de procès:</strong> {v.no_legal_proc} | <strong>Pas de proc. collective:</strong> {v.collective_proc}</p>
                                    <p><strong>Date souhaitée:</strong> {v.planned_date || 'Non spécifiée'}</p>
                                </div>

                                <div className="v-attachments">
                                    <h5>Pièces jointes :</h5>
                                    <div className="attachment-links">
                                        {v.kbis_path ? (
                                            <a href={getFileUrl(v.kbis_path)!} target="_blank" rel="noopener noreferrer" className="btn-v-file">
                                                <MdFileDownload /> Kbis
                                            </a>
                                        ) : <span>Pas de Kbis</span>}

                                        {v.statuts_path ? (
                                            <a href={getFileUrl(v.statuts_path)!} target="_blank" rel="noopener noreferrer" className="btn-v-file">
                                                <MdFileDownload /> Statuts
                                            </a>
                                        ) : <span>Pas de Statuts</span>}

                                        {v.id_proof_path ? (
                                            <a href={getFileUrl(v.id_proof_path)!} target="_blank" rel="noopener noreferrer" className="btn-v-file">
                                                <MdFileDownload /> Pièce ID
                                            </a>
                                        ) : <span>Pas d'ID</span>}
                                    </div>
                                </div>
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

export default AdminVerification;
