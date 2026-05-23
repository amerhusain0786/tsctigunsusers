import React, { useState } from 'react';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Account from './pages/Account';
import AuthModal from './components/AuthModal';

// supportive components imports
import Contact from './pages/Contact';
import FAQ from './pages/FAQ'; 
import { PrivacyPolicy, TermsOfDeployment, RefundFramework } from './pages/LegalPages';

function App() {
  const [currentPage, setCurrentPage] = useState('home'); 
  const [activeProduct, setActiveProduct] = useState(null);
  const [cartItems, setCartItems] = useState([]); 
  const [userProfile, setUserProfile] = useState(null); 
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handlePageNavigation = (targetTab) => {
    setCurrentPage(targetTab);
    window.scrollTo(0, 0); // Always snap back to top on transitions
  };

  const handleViewProduct = (product) => {
    setActiveProduct(product);
    handlePageNavigation('details');
  };

  const handleAddToCart = (product) => {
    const isAlreadyAdded = cartItems.some(item => item.id === product.id);
    if (!isAlreadyAdded) {
      setCartItems([...cartItems, product]);
    }
    // Note: If you want immediate redirect on attachment add, keep this line.
    // If you want them to stay on page to add multiple attachments, comment out below line:
    handlePageNavigation('cart'); 
  };

  // Central item excision pipeline used by the modular attachment removal setup
  const handleRemoveFromCartById = (itemId) => {
    setCartItems(cartItems.filter(item => item.id !== itemId));
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-100 font-sans antialiased pb-16 md:pb-0">
      {/* FIXED NAVBAR NOW RECEIVES CENTRAL ROUTER HOOK */}
      <Navbar onNavigate={handlePageNavigation} cartCount={cartItems.length} />

      {/* Main Structural Render Windows */}
      {currentPage === 'home' && (
        <Home 
          onProductClick={handleViewProduct} 
          onAddToCart={handleAddToCart}
          cartItems={cartItems}
        />
      )}
      
      {currentPage === 'details' && (
        <ProductDetails 
          product={activeProduct} 
          onBack={() => handlePageNavigation('home')} 
          onAddToCart={handleAddToCart}
          onRemoveFromCartById={handleRemoveFromCartById} // Injected for sub-grid state management
          cartItems={cartItems}
        />
      )}
      
      {currentPage === 'cart' && (
        <Cart 
          cartItems={cartItems} 
          onRemoveItem={(idx) => setCartItems(cartItems.filter((_, i) => i !== idx))} 
          onNavigateHome={() => handlePageNavigation('home')} 
          userProfile={userProfile}
        />
      )}
      
      {/* TRACKING SCREEN NOW INCLUDES BACK NAVIGATION PATH */}
      {currentPage === 'account' && (
        <Account userProfile={userProfile} onBack={() => handlePageNavigation('home')} />
      )}

      {currentPage === 'contact' && (
        <Contact onBack={() => handlePageNavigation('home')} />
      )}

      {currentPage === 'faq' && (
        <FAQ onBack={() => handlePageNavigation('home')} />
      )}

      {currentPage === 'privacy' && (
        <PrivacyPolicy onBack={() => handlePageNavigation('home')} />
      )}

      {currentPage === 'terms' && (
        <TermsOfDeployment onBack={() => handlePageNavigation('home')} />
      )}

      {currentPage === 'refunds' && (
        <RefundFramework onBack={() => handlePageNavigation('home')} />
      )}

      {/* Global Footer Block Section */}
      <Footer onNavigate={handlePageNavigation} />

      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />

      <BottomNav 
        activeTab={currentPage} 
        onChangeTab={handlePageNavigation} 
        cartCount={cartItems.length}
      />
    </div>
  );
}

export default App;