import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { MdDashboard, MdMessage, MdPeople, MdLogout, MdAssignment, MdArticle } from 'react-icons/md';
import './AdminSidebar.css';

const AdminSidebar: React.FC = () => {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };
    return (
        <aside className="admin-sidebar">
            <div className="admin-sidebar-header">
                <h3>Admin Panel</h3>
            </div>
            <nav className="admin-sidebar-nav">
                <ul>
                    <li>
                        <NavLink to="/admin/stat" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdDashboard className="sidebar-icon" />
                            Statistiques
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/message" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdMessage className="sidebar-icon" />
                            Messages
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/blog" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdArticle className="sidebar-icon" />
                            Blog
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/user" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdPeople className="sidebar-icon" />
                            Utilisateurs
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/verification" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdAssignment className="sidebar-icon" />
                            Vérifications
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/souscriptions-belgique" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdAssignment className="sidebar-icon" />
                            Souscriptions BE
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/souscriptions-londres" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdAssignment className="sidebar-icon" />
                            Souscriptions UK
                        </NavLink>
                    </li>
                    <li>
                        <NavLink to="/admin/expert-calls" className={({ isActive }) => isActive ? 'active' : ''}>
                            <MdAssignment className="sidebar-icon" />
                            Appels d'Expert
                        </NavLink>
                    </li>
                </ul>
            </nav>
            <div className="sidebar-footer">
                <button onClick={handleLogout} className="logout-button">
                    <MdLogout className="sidebar-icon" />
                    Déconnexion
                </button>
            </div>
        </aside>
    );
};

export default AdminSidebar;
