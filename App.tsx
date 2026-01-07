
import React, { useState, useEffect, createContext, useContext } from 'react';
import { HashRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, User, Menu, X, ChevronRight, Star, MapPin, Award, Search, Languages, MessageSquare, Plus, Trash2, Wallet, CheckCircle } from 'lucide-react';
import { UserRole, FarmerProfile, Product, Order, Language, TRANSLATIONS, User as UserType } from './types';
import { MOCK_FARMERS, MOCK_PRODUCTS, CATEGORIES } from './constants';
import Marketplace from './pages/Marketplace';
import FarmerDashboard from './pages/FarmerDashboard';
import ConsumerDashboard from './pages/ConsumerDashboard';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';

// --- Context ---
interface AppContextType {
  user: UserType | null;
  role: UserRole;
  language: Language;
  setLanguage: (lang: Language) => void;
  login: (role: UserRole) => void;
  logout: () => void;
  cart: { product: Product; quantity: number }[];
  addToCart: (product: Product, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};

// --- Main App Component ---
const App: React.FC = () => {
  const [role, setRole] = useState<UserRole>('GUEST');
  const [user, setUser] = useState<UserType | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [cart, setCart] = useState<{ product: Product; quantity: number }[]>([]);

  const t = (key: string) => TRANSLATIONS[language][key] || key;

  const login = (newRole: UserRole) => {
    setRole(newRole);
    setUser({
      id: 'u123',
      name: newRole === 'FARMER' ? 'Rajesh Kumar' : 'Arun Sharma',
      email: 'user@example.com',
      role: newRole,
      rewardPoints: 450,
      walletBalance: 1250,
      location: 'Bengaluru, KA'
    });
  };

  const logout = () => {
    setRole('GUEST');
    setUser(null);
    setCart([]);
  };

  const addToCart = (product: Product, quantity: number) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{ user, role, language, setLanguage, login, logout, cart, addToCart, removeFromCart, clearCart }}>
      <Router>
        <div className="min-h-screen flex flex-col">
          <Navbar t={t} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home t={t} />} />
              <Route path="/marketplace" element={<Marketplace t={t} />} />
              <Route path="/product/:id" element={<ProductDetails t={t} />} />
              <Route path="/dashboard" element={role === 'FARMER' ? <FarmerDashboard t={t} /> : <ConsumerDashboard t={t} />} />
              <Route path="/checkout" element={<Checkout t={t} />} />
            </Routes>
          </main>
          <Footer t={t} />
        </div>
      </Router>
    </AppContext.Provider>
  );
};

// --- Shared Components ---

const Navbar: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const { role, language, setLanguage, logout, cart, user } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="text-2xl font-bold text-green-700 font-serif">AgriConnect</span>
            </Link>
            <div className="hidden md:ml-6 md:flex md:space-x-8">
              <Link to="/marketplace" className="text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-green-500 text-sm font-medium">
                {t('browse')}
              </Link>
              {role !== 'GUEST' && (
                <Link to="/dashboard" className="text-gray-500 hover:text-gray-900 inline-flex items-center px-1 pt-1 border-b-2 border-transparent hover:border-green-500 text-sm font-medium">
                  {t('dashboard')}
                </Link>
              )}
            </div>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center bg-gray-100 rounded-lg px-3 py-1">
              <Search className="h-4 w-4 text-gray-500 mr-2" />
              <input 
                type="text" 
                placeholder={t('searchPlaceholder')}
                className="bg-transparent border-none focus:ring-0 text-sm w-48"
              />
            </div>
            
            <div className="relative group">
              <button className="flex items-center text-gray-700 hover:text-green-600">
                <Languages className="h-5 w-5 mr-1" />
                <span className="text-sm font-medium uppercase">{language}</span>
              </button>
              <div className="absolute right-0 mt-2 w-32 bg-white border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                {['en', 'hi', 'ta', 'te', 'mr'].map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang as Language)}
                    className="block w-full text-left px-4 py-2 text-sm hover:bg-green-50"
                  >
                    {lang === 'en' ? 'English' : lang === 'hi' ? 'हिन्दी' : lang === 'ta' ? 'தமிழ்' : lang === 'te' ? 'తెలుగు' : 'मराठी'}
                  </button>
                ))}
              </div>
            </div>

            <Link to="/checkout" className="relative p-2 text-gray-600 hover:text-green-600">
              <ShoppingCart className="h-6 w-6" />
              {cart.length > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-600 rounded-full">
                  {cart.length}
                </span>
              )}
            </Link>

            {role === 'GUEST' ? (
              <div className="flex space-x-2">
                <Link to="/dashboard" className="text-green-700 hover:text-green-800 px-3 py-2 text-sm font-medium">Login</Link>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-semibold text-gray-900">{user?.name}</span>
                  <span className="text-[10px] text-green-600 font-bold">{user?.rewardPoints} Points</span>
                </div>
                <button onClick={logout} className="p-2 text-gray-500 hover:text-red-600">
                  <User className="h-6 w-6" />
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-gray-500 p-2">
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 space-y-3">
          <Link to="/marketplace" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 font-medium">{t('browse')}</Link>
          <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 font-medium">{t('dashboard')}</Link>
          <Link to="/checkout" onClick={() => setIsMenuOpen(false)} className="block text-gray-700 font-medium">{t('cart')}</Link>
          <div className="pt-2 flex items-center justify-between border-t">
            <span className="text-sm font-bold text-green-700">Rewards: {user?.rewardPoints || 0}</span>
            <button onClick={logout} className="text-red-600 text-sm font-medium">Logout</button>
          </div>
        </div>
      )}
    </nav>
  );
};

const Home: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const { login } = useApp();
  const navigate = useNavigate();

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative agri-gradient py-24 px-4 sm:px-6 lg:px-8 text-white overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="lg:w-1/2">
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
              {t('welcome')}
            </h1>
            <p className="text-xl md:text-2xl text-green-50 mb-10 max-w-xl">
              {t('tagline')}. Eliminate middlemen, support farmers, and get fresh organic produce delivered to your doorstep.
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => navigate('/marketplace')}
                className="bg-white text-green-800 hover:bg-green-50 px-8 py-4 rounded-full font-bold text-lg shadow-xl transition-all"
              >
                {t('browse')}
              </button>
              <button 
                onClick={() => { login('FARMER'); navigate('/dashboard'); }}
                className="bg-green-900/40 border-2 border-white/30 backdrop-blur-sm hover:bg-green-900/60 px-8 py-4 rounded-full font-bold text-lg transition-all"
              >
                Join as a Farmer
              </button>
            </div>
          </div>
        </div>
        <div className="absolute right-0 top-0 h-full w-1/2 hidden lg:block opacity-20">
          <img src="https://picsum.photos/seed/agri/1000/1000" alt="Agriculture" className="object-cover h-full w-full mask-image-gradient" />
        </div>
      </section>

      {/* Featured Features */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="p-8 bg-green-50 rounded-2xl">
            <div className="bg-green-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Award className="text-white h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Loyalty Rewards</h3>
            <p className="text-gray-600">Earn points on every purchase and redeem them for exclusive discounts or free shipping.</p>
          </div>
          <div className="p-8 bg-amber-50 rounded-2xl">
            <div className="bg-amber-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Languages className="text-white h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Multilingual Support</h3>
            <p className="text-gray-600">Our platform is designed for everyone. Choose from over 5 regional languages.</p>
          </div>
          <div className="p-8 bg-blue-50 rounded-2xl">
            <div className="bg-blue-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <MessageSquare className="text-white h-8 w-8" />
            </div>
            <h3 className="text-xl font-bold mb-4">Direct Communication</h3>
            <p className="text-gray-600">Chat directly with farmers to understand where your food comes from and how it's grown.</p>
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="py-16 bg-gray-50 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-10">
            <div>
              <h2 className="text-3xl font-bold text-gray-900">Featured Products</h2>
              <p className="text-gray-600 mt-2">Handpicked fresh produce from verified local farmers.</p>
            </div>
            <Link to="/marketplace" className="text-green-700 font-bold flex items-center hover:text-green-800 transition-colors">
              View All <ChevronRight className="h-5 w-5 ml-1" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {MOCK_PRODUCTS.map(product => (
              <ProductCard key={product.id} product={product} t={t} />
            ))}
          </div>
        </div>
      </section>

      {/* Trust & Transparency */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <img 
              src="https://picsum.photos/seed/trust/800/600" 
              alt="Farmer Trust" 
              className="rounded-3xl shadow-2xl"
            />
          </div>
          <div className="md:w-1/2">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Empowering Rural India, One Sale at a Time</h2>
            <p className="text-lg text-gray-600 mb-8 leading-relaxed">
              AgriConnect isn't just a marketplace; it's a movement to restore dignity and fair pay to the farming community. 
              By connecting you directly with the source, we ensure that farmers get up to 40% higher margins while you get fresher, more affordable produce.
            </p>
            <ul className="space-y-4">
              {[
                'Verified farmer profiles with real photos and certifications',
                'Transparent pricing with breakdown of costs',
                'Secure UPI-based payments for instant settlement',
                'Traceable farm-to-door delivery path'
              ].map((item, i) => (
                <li key={i} className="flex items-center text-gray-800 font-medium">
                  <CheckCircle className="text-green-600 h-6 w-6 mr-3 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
};

export const ProductCard: React.FC<{ product: Product, t: (k: string) => string }> = ({ product, t }) => {
  const { addToCart } = useApp();
  const navigate = useNavigate();

  return (
    <div className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition-shadow border overflow-hidden flex flex-col h-full group">
      <div className="relative h-48 overflow-hidden">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
        />
        {product.discountTag && (
          <div className="absolute top-4 left-4 bg-red-600 text-white text-xs font-bold px-3 py-1 rounded-full">
            {product.discountTag}
          </div>
        )}
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm text-green-800 text-xs font-bold px-2 py-1 rounded-md border border-green-100">
          {product.category}
        </div>
      </div>
      <div className="p-6 flex-grow flex flex-col">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{product.name}</h3>
          <div className="flex items-center text-amber-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="text-sm font-bold ml-1">4.5</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm mb-4 line-clamp-2">{product.description}</p>
        
        <div className="mt-auto">
          <div className="flex items-end justify-between mb-4">
            <div>
              <span className="text-2xl font-bold text-green-700">₹{product.price}</span>
              <span className="text-sm text-gray-500 font-medium ml-1">/ {product.unit}</span>
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through ml-2">₹{product.originalPrice}</span>
              )}
            </div>
            <div className="text-[10px] bg-green-50 text-green-700 px-2 py-1 rounded border border-green-100 font-bold">
              Grade {product.qualityGrade}
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-2">
            <button 
              onClick={() => navigate(`/product/${product.id}`)}
              className="flex items-center justify-center bg-gray-100 text-gray-700 font-bold py-2 rounded-lg hover:bg-gray-200 transition-colors text-sm"
            >
              Details
            </button>
            <button 
              onClick={() => addToCart(product, 1)}
              className="flex items-center justify-center bg-green-600 text-white font-bold py-2 rounded-lg hover:bg-green-700 transition-colors text-sm"
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const Footer: React.FC<{ t: (k: string) => string }> = ({ t }) => (
  <footer className="bg-gray-900 text-white py-12 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
      <div>
        <h3 className="text-2xl font-bold font-serif text-green-400 mb-6">AgriConnect</h3>
        <p className="text-gray-400 text-sm leading-relaxed">
          The smart marketplace for Indian farmers. Bridging the gap between the field and the kitchen.
        </p>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6">Quick Links</h4>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li><Link to="/marketplace" className="hover:text-white transition-colors">Marketplace</Link></li>
          <li><Link to="/dashboard" className="hover:text-white transition-colors">Farmer Login</Link></li>
          <li><Link to="/dashboard" className="hover:text-white transition-colors">Consumer Portal</Link></li>
          <li><Link to="/rewards" className="hover:text-white transition-colors">Reward Program</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6">Support</h4>
        <ul className="space-y-3 text-gray-400 text-sm">
          <li>Help Center</li>
          <li>Shipping Policy</li>
          <li>Refund Policy</li>
          <li>Privacy Policy</li>
        </ul>
      </div>
      <div>
        <h4 className="font-bold text-lg mb-6">Get App</h4>
        <div className="space-y-3">
          <div className="bg-gray-800 p-3 rounded-lg border border-gray-700 flex items-center space-x-3 cursor-pointer hover:bg-gray-700 transition-colors">
            <div className="bg-white p-1 rounded">
              <img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" alt="Google Play" className="h-6" />
            </div>
            <div>
              <p className="text-[10px] text-gray-400">GET IT ON</p>
              <p className="text-xs font-bold uppercase tracking-tight">Google Play</p>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
      © {new Date().getFullYear()} AgriConnect. Empowering Rural Communities.
    </div>
  </footer>
);

export default App;
