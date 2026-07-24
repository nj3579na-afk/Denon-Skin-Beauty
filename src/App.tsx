import React from 'react';
import { StoreProvider, useStore } from './context/StoreContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { WhatsAppButton } from './components/common/WhatsAppButton';

import { HomePage } from './components/pages/HomePage';
import { ShopPage } from './components/pages/ShopPage';
import { ProductDetailPage } from './components/pages/ProductDetailPage';
import { AISkinAnalysisPage } from './components/pages/AISkinAnalysisPage';
import { AIBeautyConsultantPage } from './components/pages/AIBeautyConsultantPage';
import { CartPage } from './components/pages/CartPage';
import { CheckoutPage } from './components/pages/CheckoutPage';
import { CustomerDashboardPage } from './components/pages/CustomerDashboardPage';
import { WishlistPage } from './components/pages/WishlistPage';
import { ComparePage } from './components/pages/ComparePage';
import { ReviewsPage } from './components/pages/ReviewsPage';
import { BlogPage } from './components/pages/BlogPage';
import { InfoPages } from './components/pages/InfoPages';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { AdminLoginPage } from './components/admin/AdminLoginPage';
import { AdminRegistrationPage } from './components/admin/AdminRegistrationPage';
import { AdminForgotPasswordPage } from './components/admin/AdminForgotPasswordPage';

const MainApp: React.FC = () => {
  const { activePage, adminUsers, currentAdmin } = useStore();

  const renderAdminFlow = () => {
    if (adminUsers.length === 0) {
      return <AdminRegistrationPage />;
    }
    if (!currentAdmin) {
      return <AdminLoginPage />;
    }
    return <AdminDashboardPage />;
  };

  const renderContent = () => {
    switch (activePage) {
      case 'home':
        return <HomePage />;
      case 'shop':
      case 'categories':
      case 'offers':
      case 'new-arrivals':
      case 'best-sellers':
        return <ShopPage />;
      case 'product-detail':
        return <ProductDetailPage />;
      case 'ai-skin-analysis':
        return <AISkinAnalysisPage />;
      case 'ai-beauty-consultant':
        return <AIBeautyConsultantPage />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <CheckoutPage />;
      case 'customer-dashboard':
        return <CustomerDashboardPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'compare':
        return <ComparePage />;
      case 'reviews':
        return <ReviewsPage />;
      case 'blog':
        return <BlogPage />;
      case 'about-us':
        return <InfoPages pageType="about" />;
      case 'contact-us':
        return <InfoPages pageType="contact" />;
      case 'faq':
        return <InfoPages pageType="faq" />;
      case 'policy':
        return <InfoPages pageType="policy" />;
      case 'admin':
      case 'admin-dashboard':
        return renderAdminFlow();
      case 'admin-login':
        if (adminUsers.length === 0) return <AdminRegistrationPage />;
        if (currentAdmin) return <AdminDashboardPage />;
        return <AdminLoginPage />;
      case 'admin-register':
        return <AdminRegistrationPage />;
      case 'admin-forgot-password':
        return <AdminForgotPasswordPage />;
      default:
        return <HomePage />;
    }
  };

  const isStandaloneAdminPage = 
    (activePage === 'admin-login' || activePage === 'admin-register' || activePage === 'admin-forgot-password' || (activePage === 'admin' && (!currentAdmin || adminUsers.length === 0)) || (activePage === 'admin-dashboard' && (!currentAdmin || adminUsers.length === 0)));

  if (isStandaloneAdminPage) {
    return (
      <div className="min-h-screen bg-[#0C0C0C] text-[#FAF9F6] font-sans antialiased">
        {renderContent()}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-[#1A1A1A] font-sans antialiased flex flex-col justify-between selection:bg-[#D4AF37] selection:text-black">
      <div>
        <AnnouncementBar />
        <Navbar />
        <main>
          {renderContent()}
        </main>
      </div>

      <Footer />
      <WhatsAppButton />
    </div>
  );
};

export function App() {
  return (
    <StoreProvider>
      <MainApp />
    </StoreProvider>
  );
}

export default App;
