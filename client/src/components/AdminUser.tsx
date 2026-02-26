import React, { useState, useEffect } from 'react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import './AdminUser.css';

interface User {
    id: number;
    email: string;
    role: 'admin' | 'user';
}

const AdminUser: React.FC = () => {
    useDocumentTitle('Utilisateurs - Admin');
    const [users, setUsers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [newUserEmail, setNewUserEmail] = useState('');
    const [newUserPassword, setNewUserPassword] = useState('');
    const [newUserRole, setNewUserRole] = useState<'admin' | 'user'>('user');
    const [createStatus, setCreateStatus] = useState<string>('');

    const fetchUsers = async () => {
        setLoading(true);
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch('/api/users', {
                headers: { 'Authorization': `Bearer ${token}` }
            });

            if (!response.ok) {
                throw new Error('Erreur lors de la récupération des utilisateurs');
            }

            const data = await response.json();
            setUsers(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleCreateUser = async (e: React.FormEvent) => {
        e.preventDefault();
        setCreateStatus('Création en cours...');
        const token = localStorage.getItem('token');
        if (!token) return;

        try {
            const response = await fetch('/api/users', {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: newUserEmail,
                    password: newUserPassword,
                    role: newUserRole
                })
            });

            const data = await response.json();

            if (response.ok) {
                setCreateStatus('Utilisateur créé avec succès !');
                setNewUserEmail('');
                setNewUserPassword('');
                fetchUsers(); // Refresh the list
            } else {
                setCreateStatus(data.error || 'Erreur lors de la création');
            }
        } catch (err: any) {
            setCreateStatus('Erreur de réseau');
        }
    };

    if (loading && users.length === 0) return <div className="admin-loading">Chargement des utilisateurs...</div>;

    return (
        <div className="admin-user-container fade-in-up">
            <div className="admin-user-header">
                <h2>Gestion des Utilisateurs</h2>
            </div>

            {error && <div className="admin-error">{error}</div>}

            <div className="admin-user-content">
                <div className="user-creation-card">
                    <h3>Créer un nouvel utilisateur</h3>
                    <form className="user-creation-form" onSubmit={handleCreateUser}>
                        <div className="form-group">
                            <label>Email</label>
                            <input
                                type="email"
                                required
                                value={newUserEmail}
                                onChange={e => setNewUserEmail(e.target.value)}
                                placeholder="nouvel@utilisateur.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Mot de passe temporaire</label>
                            <input
                                type="text"
                                required
                                value={newUserPassword}
                                onChange={e => setNewUserPassword(e.target.value)}
                                placeholder="Mot de passe"
                            />
                        </div>
                        <div className="form-group">
                            <label>Rôle</label>
                            <select value={newUserRole} onChange={e => setNewUserRole(e.target.value as 'user' | 'admin')}>
                                <option value="user">Utilisateur Standard (User)</option>
                                <option value="admin">Administrateur (Admin)</option>
                            </select>
                        </div>
                        <button type="submit" className="btn-create-user">Créer l'utilisateur</button>
                        {createStatus && <p className={`create-status ${createStatus.includes('succès') ? 'success' : 'error'}`}>{createStatus}</p>}
                    </form>
                </div>

                <div className="users-list-card">
                    <h3>Liste des comptes ({users.length})</h3>
                    <table className="users-table">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Email</th>
                                <th>Rôle</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id}>
                                    <td>{user.id}</td>
                                    <td>{user.email}</td>
                                    <td>
                                        <span className={`role-badge ${user.role}`}>
                                            {user.role === 'admin' ? 'Administrateur' : 'Utilisateur'}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminUser;
