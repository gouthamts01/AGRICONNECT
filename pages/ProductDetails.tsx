
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronLeft, Star, MapPin, Calendar, Award, MessageSquare, ShieldCheck, ShoppingCart, Info, CheckCircle } from 'lucide-react';
import { MOCK_PRODUCTS, MOCK_FARMERS } from '../constants';
import { useApp } from '../App';

const ProductDetails: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useApp();
  const [qty, setQty] = useState(1);

  const product = MOCK_PRODUCTS.find(p => p.id === id);
  const farmer = MOCK_FARMERS.find(f => f.id === product?.farmerId);

  if (!product || !farmer) {
    return <div className="p-20 text-center">Product not found.</div>;
  }

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button 
          onClick={() => navigate(-1)} 
          className="flex items-center text-gray-600 hover:text-green-700 font-medium mb-6 transition-colors"
        >
          <ChevronLeft className="h-5 w-5 mr-1" />
          Back to Marketplace
        </button>

        <div className="bg-white rounded-3xl shadow-sm border overflow-hidden flex flex-col lg:flex-row">
          {/* Left: Product Images */}
          <div className="lg:w-1/2 p-4 lg:p-8">
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 mb-4 border border-gray-100">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square rounded-xl bg-gray-100 cursor-pointer border hover:border-green-500 overflow-hidden">
                  <img src={`https://picsum.photos/seed/${product.id}${i}/200`} alt="preview" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </div>

          {/* Right: Product Info */}
          <div className="lg:w-1/2 p-6 lg:p-12 lg:border-l">
            <div className="flex items-center space-x-2 mb-4">
              <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                {product.category}
              </span>
              {product.available ? (
                <span className="flex items-center text-green-600 text-xs font-bold">
                  <CheckCircle className="h-3 w-3 mr-1" /> In Stock
                </span>
              ) : (
                <span className="text-red-600 text-xs font-bold">Out of Stock</span>
              )}
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-extrabold text-gray-900 mb-2">{product.name}</h1>
            
            <div className="flex items-center mb-6">
              <div className="flex items-center text-amber-500">
                {[1, 2, 3, 4, 5].map(i => (
                  <Star key={i} className={`h-4 w-4 ${i === 5 ? 'text-gray-300' : 'fill-current'}`} />
                ))}
              </div>
              <span className="ml-2 text-sm text-gray-500 font-medium">4.8 (124 reviews)</span>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline space-x-2">
                <span className="text-4xl font-black text-green-700">₹{product.price}</span>
                <span className="text-lg text-gray-500">/ {product.unit}</span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-400 line-through">₹{product.originalPrice}</span>
                )}
              </div>
              <p className="text-green-600 text-sm font-bold mt-1">Inclusive of all taxes</p>
            </div>

            <div className="bg-green-50 rounded-2xl p-6 mb-8 border border-green-100">
              <h3 className="text-green-900 font-bold text-sm mb-4 uppercase tracking-widest flex items-center">
                <Info className="h-4 w-4 mr-2" />
                Special Offers
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center text-green-800 text-sm font-medium">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3" />
                  Buy 5kg or more for additional 10% discount
                </li>
                <li className="flex items-center text-green-800 text-sm font-medium">
                  <div className="w-1.5 h-1.5 bg-green-500 rounded-full mr-3" />
                  Free delivery for first-time orders
                </li>
              </ul>
            </div>

            <div className="flex items-center space-x-4 mb-8">
              <div className="flex items-center border rounded-xl overflow-hidden h-12">
                <button 
                  onClick={() => setQty(Math.max(1, qty - 1))}
                  className="px-4 py-2 hover:bg-gray-100 text-xl font-bold"
                >-</button>
                <span className="px-6 py-2 text-lg font-bold w-16 text-center">{qty}</span>
                <button 
                  onClick={() => setQty(qty + 1)}
                  className="px-4 py-2 hover:bg-gray-100 text-xl font-bold"
                >+</button>
              </div>
              <button 
                onClick={() => addToCart(product, qty)}
                className="flex-grow flex items-center justify-center bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-green-200 h-12"
              >
                <ShoppingCart className="h-5 w-5 mr-2" />
                Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t pt-8">
              <div className="text-center">
                <ShieldCheck className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-[10px] font-bold text-gray-500 uppercase">Quality Check</p>
                <p className="text-xs font-bold text-gray-900">Grade {product.qualityGrade}</p>
              </div>
              <div className="text-center">
                <MapPin className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-[10px] font-bold text-gray-500 uppercase">Provenance</p>
                <p className="text-xs font-bold text-gray-900">Direct From Farm</p>
              </div>
              <div className="text-center">
                <Award className="h-8 w-8 text-green-600 mx-auto mb-2" />
                <p className="text-[10px] font-bold text-gray-500 uppercase">Rewards</p>
                <p className="text-xs font-bold text-gray-900">Earn 50 Points</p>
              </div>
            </div>
          </div>
        </div>

        {/* Farmer Profile Section */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h2 className="text-2xl font-bold mb-6">About this Farm</h2>
              <div className="flex flex-col md:flex-row gap-8 items-start">
                <img src={farmer.photo} alt={farmer.name} className="w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-lg" />
                <div className="flex-grow">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{farmer.name}</h3>
                    <div className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-lg">Verified Farmer</div>
                  </div>
                  <div className="flex items-center text-gray-500 mb-4 font-medium">
                    <MapPin className="h-4 w-4 mr-1" />
                    {farmer.location.village}, {farmer.location.district}, {farmer.location.state}
                  </div>
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Experience</p>
                      <p className="text-sm font-bold text-gray-900">{farmer.experience} Years</p>
                    </div>
                    <div className="bg-gray-50 p-3 rounded-xl border border-gray-100">
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Farming Type</p>
                      <p className="text-sm font-bold text-gray-900">{farmer.farmingType}</p>
                    </div>
                  </div>
                  <div className="space-y-2 mb-6">
                    <p className="text-sm text-gray-600 font-bold mb-1 uppercase tracking-tight">Main Crops</p>
                    <div className="flex flex-wrap gap-2">
                      {farmer.cropsGrown.map(crop => (
                        <span key={crop} className="bg-amber-50 text-amber-700 text-xs font-bold px-3 py-1 rounded-full border border-amber-100">{crop}</span>
                      ))}
                    </div>
                  </div>
                  <button className="flex items-center justify-center gap-2 bg-green-50 text-green-700 font-bold w-full py-3 rounded-xl hover:bg-green-100 transition-colors">
                    <MessageSquare className="h-5 w-5" />
                    Chat with {farmer.name.split(' ')[0]}
                  </button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h2 className="text-2xl font-bold mb-6">Product Description</h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                {product.description}
              </p>
              <p className="text-gray-600 leading-relaxed">
                Every purchase from {farmer.name} helps sustain local traditional farming practices. 
                Our {product.name} are harvested on the day of dispatch to ensure maximum nutrient density and peak flavor.
              </p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-amber-900 text-amber-50 rounded-3xl p-8 shadow-xl">
              <h3 className="text-xl font-bold mb-4">Certifications</h3>
              <div className="space-y-4">
                {farmer.certifications.map(cert => (
                  <div key={cert} className="flex items-start space-x-3 bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/10">
                    <ShieldCheck className="h-6 w-6 text-amber-400 flex-shrink-0" />
                    <div>
                      <p className="font-bold">{cert}</p>
                      <p className="text-xs text-amber-200">Valid till Dec 2025</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h3 className="text-xl font-bold mb-6">Consumer Reviews</h3>
              <div className="space-y-6">
                {[1, 2].map(i => (
                  <div key={i} className="border-b last:border-0 pb-6 last:pb-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="font-bold text-gray-900">Customer {i}</p>
                      <div className="flex items-center text-amber-500">
                        <Star className="h-3 w-3 fill-current" />
                        <span className="text-xs font-bold ml-1">5.0</span>
                      </div>
                    </div>
                    <p className="text-sm text-gray-500 italic">"The quality of the {product.name.toLowerCase()} is outstanding. You can really taste the difference between these and store-bought ones."</p>
                  </div>
                ))}
                <button className="w-full text-green-700 font-bold text-sm hover:underline py-2">
                  View all 124 reviews
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
