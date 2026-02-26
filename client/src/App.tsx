import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Contact from './components/Contact';
import Login from './components/Login';
import Register from './components/Register';
import AdminLayout from './components/AdminLayout';
import AdminStat from './components/AdminStat';
import AdminMessage from './components/AdminMessage';
import AdminUser from './components/AdminUser';
import AdminVerification from './components/AdminVerification';
import AdminSubscriptionBelgique from './components/AdminSubscriptionBelgique';
import PrivacyPolicy from './components/PrivacyPolicy';
import TermsConditions from './components/TermsConditions';
import SubscriptionBelgique from './components/SubscriptionBelgique';
import SubscriptionLondres from './components/SubscriptionLondres';
import AdminSubscriptionLondres from './components/AdminSubscriptionLondres';
import ExpertCall from './components/ExpertCall';
import AdminExpertCalls from './components/AdminExpertCalls';
import Footer from './components/Footer';
import Belgique from './components/Belgique';
import Transfert from './components/Transfert';
import CreerSociete from './components/CreerSociete';
import Verification from './components/Verification';
import Blog from './components/Blog';
import BlogDetail from './components/BlogDetail';
import AdminBlog from './components/AdminBlog';
import MissionVision from './components/MissionVision';
import LatestNews from './components/LatestNews';
import { useDocumentTitle } from './hooks/useDocumentTitle';
import WhatsAppButton from './components/WhatsAppButton';

const Home: React.FC = () => {
    useDocumentTitle(
        'Accueil',
        'Cdt-Conseil : Expert en création de société à Londres et en Belgique. Accompagnement sur mesure pour votre transformation digitale.',
        'création société, Londres, Belgique, conseil digital, optimisation fiscale'
    );
    return (
        <>
            <Hero />
            <MissionVision />
            <Features />
            <LatestNews />
        </>
    );
};

const App: React.FC = () => {
    return (
        <Router>
            <div className="app">
                <Header />
                <main>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/transfert-de-siege" element={<Transfert />} />
                        <Route path="/creer-une-societe" element={<CreerSociete />} />
                        <Route path="/souscription-creation-societe-a-londres" element={<SubscriptionLondres />} />
                        <Route path="/creer-une-societe-en-belgique" element={<Belgique />} />
                        <Route path="/appel-telephonique-avec-un-expert" element={<ExpertCall />} />
                        <Route path="/souscription-creation-societe-en-belgique" element={<SubscriptionBelgique />} />
                        <Route path="/actus" element={<Blog />} />
                        <Route path="/actus/:id" element={<BlogDetail />} />
                        <Route path="/verification" element={<Verification />} />
                        <Route path="/politique-de-confidentialite" element={<PrivacyPolicy />} />
                        <Route path="/conditions-generales" element={<TermsConditions />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/register" element={<Register />} />
                        <Route path="/admin" element={<AdminLayout />}>
                            <Route index element={<Navigate to="/admin/stat" replace />} />
                            <Route path="stat" element={<AdminStat />} />
                            <Route path="message" element={<AdminMessage />} />
                            <Route path="blog" element={<AdminBlog />} />
                            <Route path="user" element={<AdminUser />} />
                            <Route path="verification" element={<AdminVerification />} />
                            <Route path="souscriptions-belgique" element={<AdminSubscriptionBelgique />} />
                            <Route path="souscriptions-londres" element={<AdminSubscriptionLondres />} />
                            <Route path="expert-calls" element={<AdminExpertCalls />} />
                        </Route>
                    </Routes>
                </main>
                <Footer />
                <WhatsAppButton />
            </div>
        </Router>
    );
};

export default App;
