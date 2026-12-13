import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { HomePage } from './pages/public/HomePage';
import { TemplatesPage } from './pages/public/TemplatesPage';
import { TemplateDetailPage } from './pages/public/TemplateDetailPage';
import { EditorPage } from './pages/public/EditorPage';
import { PricingPage } from './pages/public/PricingPage';
import { LogoDesignPage } from './pages/public/LogoDesignPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { ShopOverviewPage } from './pages/shop/ShopOverviewPage';
import { ShopTemplatesPage } from './pages/shop/ShopTemplatesPage';
import { ShopDocumentsPage } from './pages/shop/ShopDocumentsPage';
import { ShopTeamPage } from './pages/shop/ShopTeamPage';
import { ShopSubscriptionPage } from './pages/shop/ShopSubscriptionPage';

const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/:slug" element={<TemplateDetailPage />} />
        <Route path="/editor/:slug" element={<EditorPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/logo-design" element={<LogoDesignPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />

        {/* Shop Demonstration Routes */}
        <Route path="/shop/demo" element={<ShopOverviewPage />} />
        <Route path="/shop/demo/templates" element={<ShopTemplatesPage />} />
        <Route path="/shop/demo/documents" element={<ShopDocumentsPage />} />
        <Route path="/shop/demo/team" element={<ShopTeamPage />} />
        <Route path="/shop/demo/subscription" element={<ShopSubscriptionPage />} />

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
