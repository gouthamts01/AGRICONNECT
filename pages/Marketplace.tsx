
import React, { useState, useMemo } from 'react';
import { Filter, Search, MapPin, Grid, List, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { MOCK_PRODUCTS, CATEGORIES, MOCK_FARMERS } from '../constants';
import { ProductCard } from '../App';

interface MarketplaceProps {
  t: (k: string) => string;
}

const Marketplace: React.FC<MarketplaceProps> = ({ t }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    return MOCK_PRODUCTS.filter(p => {
      const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
      return matchesCategory && matchesSearch && matchesPrice;
    });
  }, [selectedCategory, searchQuery, priceRange]);

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Search Header */}
      <div className="bg-white border-b py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-6">Agri Marketplace</h1>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-grow relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input 
                type="text" 
                placeholder="Search for organic vegetables, fruits, grains..."
                className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-xl border-none focus:ring-2 focus:ring-green-500"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              className="md:w-32 flex items-center justify-center gap-2 bg-green-50 text-green-700 border border-green-200 font-bold px-4 py-3 rounded-xl hover:bg-green-100 transition-colors"
            >
              <SlidersHorizontal className="h-5 w-5" />
              Filters
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={`md:w-64 space-y-8 ${showFilters ? 'block' : 'hidden md:block'}`}>
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              <button 
                onClick={() => setSelectedCategory('All')}
                className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === 'All' ? 'bg-green-600 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
              >
                All Products
              </button>
              {CATEGORIES.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${selectedCategory === cat ? 'bg-green-600 text-white' : 'hover:bg-gray-200 text-gray-700'}`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-4">Price Range</h3>
            <div className="px-2">
              <input 
                type="range" 
                min="0" 
                max="1000" 
                step="10" 
                value={priceRange[1]}
                onChange={(e) => setPriceRange([0, parseInt(e.target.value)])}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-green-600"
              />
              <div className="flex justify-between mt-2 text-xs font-bold text-gray-500">
                <span>₹0</span>
                <span>Max: ₹{priceRange[1]}</span>
              </div>
            </div>
          </div>

          <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100">
            <h3 className="text-amber-800 font-bold flex items-center mb-3">
              <MapPin className="h-4 w-4 mr-2" />
              Near You
            </h3>
            <p className="text-sm text-amber-700 mb-4">Finding fresh harvest within 50km of your location.</p>
            <button className="w-full bg-amber-600 text-white text-xs font-bold py-2 rounded-lg shadow-sm hover:bg-amber-700 transition-colors">
              Detect Location
            </button>
          </div>
        </aside>

        {/* Product Grid */}
        <main className="flex-grow">
          <div className="flex justify-between items-center mb-6">
            <p className="text-gray-600 font-medium">Showing {filteredProducts.length} items</p>
            <div className="flex bg-white rounded-lg border p-1">
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400"><Grid className="h-5 w-5" /></button>
              <button className="p-1 hover:bg-gray-100 rounded text-gray-400"><List className="h-5 w-5" /></button>
            </div>
          </div>

          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <ProductCard key={product.id} product={product} t={t} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-2xl border p-12 text-center">
              <div className="bg-gray-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="h-10 w-10 text-gray-400" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">No products found</h2>
              <p className="text-gray-500">Try adjusting your filters or search terms.</p>
              <button 
                onClick={() => { setSelectedCategory('All'); setSearchQuery(''); setPriceRange([0, 1000]); }}
                className="mt-6 text-green-700 font-bold hover:underline"
              >
                Clear all filters
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Marketplace;
