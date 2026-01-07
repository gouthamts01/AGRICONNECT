
import React from 'react';
import { ShoppingBag, Heart, Award, Wallet, Clock, Package, MapPin, ChevronRight, Settings, Bell } from 'lucide-react';
import { useApp } from '../App';

const ConsumerDashboard: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const { user } = useApp();

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Welcome Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Welcome back, {user?.name}!</h1>
            <p className="text-gray-500 mt-1">Manage your orders and track your reward points here.</p>
          </div>
          <div className="flex space-x-3">
            <button className="bg-white p-3 rounded-xl border hover:bg-gray-50 transition-colors relative">
              <Bell className="h-6 w-6 text-gray-600" />
              <span className="absolute top-3 right-3 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="bg-white p-3 rounded-xl border hover:bg-gray-50 transition-colors">
              <Settings className="h-6 w-6 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white p-8 rounded-3xl border shadow-sm flex items-center gap-6">
            <div className="bg-green-100 p-4 rounded-2xl">
              <Award className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">AgriPoints</p>
              <h3 className="text-3xl font-black text-gray-900">{user?.rewardPoints}</h3>
              <p className="text-xs text-green-600 font-bold">≈ ₹{(user?.rewardPoints || 0) * 0.1} Savings</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border shadow-sm flex items-center gap-6">
            <div className="bg-blue-100 p-4 rounded-2xl">
              <Wallet className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Wallet Balance</p>
              <h3 className="text-3xl font-black text-gray-900">₹{user?.walletBalance}</h3>
              <p className="text-xs text-blue-600 font-bold">Recharge for 5% Cashback</p>
            </div>
          </div>
          <div className="bg-white p-8 rounded-3xl border shadow-sm flex items-center gap-6">
            <div className="bg-amber-100 p-4 rounded-2xl">
              <Package className="h-8 w-8 text-amber-600" />
            </div>
            <div>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Active Orders</p>
              <h3 className="text-3xl font-black text-gray-900">2</h3>
              <p className="text-xs text-amber-600 font-bold">1 Out for Delivery</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Recent Orders */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
              <div className="px-8 py-6 border-b flex justify-between items-center">
                <h2 className="text-xl font-bold">Recent Orders</h2>
                <button className="text-green-700 text-sm font-bold hover:underline">View All</button>
              </div>
              <div className="divide-y">
                {[
                  { id: '#ORD-9821', date: 'Oct 12, 2023', total: 450, status: 'DELIVERED', farmer: 'Rajesh K.' },
                  { id: '#ORD-7712', date: 'Oct 15, 2023', total: 1240, status: 'SHIPPED', farmer: 'Laxmi Devi' }
                ].map(order => (
                  <div key={order.id} className="px-8 py-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="bg-gray-100 p-3 rounded-xl">
                        <ShoppingBag className="h-6 w-6 text-gray-500" />
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{order.id}</p>
                        <p className="text-xs text-gray-500">{order.date} • From {order.farmer}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-gray-900">₹{order.total}</p>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-tighter ${order.status === 'DELIVERED' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Side Panels */}
          <div className="space-y-8">
            <div className="bg-green-700 text-white rounded-3xl p-8 shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4">Refer & Earn</h3>
                <p className="text-green-100 text-sm mb-6">Invite your friends to AgriConnect and earn 500 reward points on their first purchase.</p>
                <button className="bg-white text-green-700 w-full py-3 rounded-xl font-bold hover:bg-green-50 transition-all">
                  Get Invite Link
                </button>
              </div>
              <div className="absolute -right-8 -bottom-8 opacity-10">
                <Award className="h-48 w-48" />
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h3 className="text-lg font-bold mb-6">Saved Addresses</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 rounded-xl border border-green-100 bg-green-50/50">
                  <MapPin className="h-5 w-5 text-green-600 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-gray-900">Home</p>
                    <p className="text-xs text-gray-500 leading-relaxed">24th Cross, Malleshwaram, Bengaluru, Karnataka - 560003</p>
                  </div>
                </div>
                <button className="w-full flex items-center justify-center gap-2 text-green-700 font-bold py-2 border-2 border-dashed border-green-200 rounded-xl hover:bg-green-50 transition-colors">
                  Add New Address
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ConsumerDashboard;
