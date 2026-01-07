
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { Plus, Package, DollarSign, TrendingUp, Users, AlertCircle, Edit, Trash2, CheckCircle } from 'lucide-react';

const FarmerDashboard: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const salesData = [
    { name: 'Mon', sales: 4000 },
    { name: 'Tue', sales: 3000 },
    { name: 'Wed', sales: 2000 },
    { name: 'Thu', sales: 2780 },
    { name: 'Fri', sales: 1890 },
    { name: 'Sat', sales: 2390 },
    { name: 'Sun', sales: 3490 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h1 className="text-3xl font-extrabold text-gray-900">Farmer Portal</h1>
            <p className="text-gray-500 mt-1">Manage your harvest, view sales, and connect with customers.</p>
          </div>
          <button className="flex items-center justify-center gap-2 bg-green-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-green-700 transition-shadow shadow-lg shadow-green-200">
            <Plus className="h-5 w-5" />
            List New Crop
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <div className="bg-green-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-green-600">
              <DollarSign className="h-6 w-6" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Total Sales</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">₹42,850</h3>
            <div className="flex items-center text-green-600 text-xs font-bold mt-2">
              <TrendingUp className="h-3 w-3 mr-1" />
              +12% from last week
            </div>
          </div>
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <div className="bg-blue-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-blue-600">
              <Package className="h-6 w-6" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Active Listings</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">8 Crops</h3>
            <p className="text-xs text-blue-600 font-bold mt-2">124kg total stock</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <div className="bg-amber-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-amber-600">
              <Users className="h-6 w-6" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Customers</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">156</h3>
            <p className="text-xs text-amber-600 font-bold mt-2">24 new this month</p>
          </div>
          <div className="bg-white p-6 rounded-3xl border shadow-sm">
            <div className="bg-red-100 w-12 h-12 rounded-2xl flex items-center justify-center mb-4 text-red-600">
              <AlertCircle className="h-6 w-6" />
            </div>
            <p className="text-gray-500 text-xs font-bold uppercase tracking-widest">Out of Stock</p>
            <h3 className="text-2xl font-black text-gray-900 mt-1">2 Items</h3>
            <p className="text-xs text-red-600 font-bold mt-2">Restock suggested</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          {/* Sales Chart */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-8 border shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-xl font-bold">Sales Performance</h2>
              <select className="bg-gray-50 border border-gray-200 text-sm font-bold rounded-lg px-3 py-1 text-gray-700 outline-none">
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                  <Tooltip 
                    cursor={{fill: '#f8fafc'}}
                    contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)'}} 
                  />
                  <Bar dataKey="sales" fill="#16a34a" radius={[6, 6, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Quick Actions / Alerts */}
          <div className="space-y-8">
            <div className="bg-white rounded-3xl p-8 border shadow-sm">
              <h2 className="text-xl font-bold mb-6">Active Harvest</h2>
              <div className="space-y-4">
                {[
                  { name: 'Organic Tomatoes', stock: '24kg', status: 'IN_STOCK' },
                  { name: 'Red Onions', stock: '85kg', status: 'IN_STOCK' },
                  { name: 'Ragi Grains', stock: '0kg', status: 'OUT_OF_STOCK' }
                ].map(item => (
                  <div key={item.name} className="flex items-center justify-between p-4 rounded-2xl bg-gray-50 border border-gray-100">
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-500">Stock: {item.stock}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit className="h-4 w-4" /></button>
                      <button className="p-2 text-red-600 hover:bg-red-50 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </div>
                ))}
              </div>
              <button className="w-full mt-6 text-green-700 font-bold text-sm hover:underline">View All Inventory</button>
            </div>

            <div className="bg-green-800 text-white rounded-3xl p-8 shadow-xl">
              <div className="flex items-center space-x-3 mb-4">
                <CheckCircle className="h-6 w-6 text-green-400" />
                <h3 className="text-xl font-bold">NPOP Certified</h3>
              </div>
              <p className="text-green-100 text-sm leading-relaxed mb-6">Your organic certification is active until Dec 2025. You are eligible for the "Premium Eco" badge on your profile.</p>
              <button className="bg-white/10 hover:bg-white/20 text-white border border-white/20 w-full py-3 rounded-xl font-bold transition-all text-sm">
                View Documents
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FarmerDashboard;
