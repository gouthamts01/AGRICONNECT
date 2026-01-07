
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ShieldCheck, CreditCard, Award, ChevronLeft, CheckCircle, Smartphone } from 'lucide-react';
import { useApp } from '../App';

const Checkout: React.FC<{ t: (k: string) => string }> = ({ t }) => {
  const { cart, removeFromCart, clearCart, user } = useApp();
  const [step, setStep] = useState<'CART' | 'PAYMENT' | 'SUCCESS'>('CART');
  const [paymentMethod, setPaymentMethod] = useState<'UPI' | 'WALLET'>('UPI');
  const navigate = useNavigate();

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const delivery = subtotal > 500 ? 0 : 40;
  const rewardPointsEarned = Math.floor(subtotal / 10);
  const total = subtotal + delivery;

  if (cart.length === 0 && step !== 'SUCCESS') {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
        <div className="bg-gray-100 p-8 rounded-full mb-6">
          <Trash2 className="h-16 w-16 text-gray-400" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added any fresh farm produce to your cart yet.</p>
        <button 
          onClick={() => navigate('/marketplace')}
          className="bg-green-600 text-white font-bold px-8 py-3 rounded-xl shadow-lg hover:bg-green-700 transition-all"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  if (step === 'SUCCESS') {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center p-8 text-center bg-green-50">
        <div className="bg-white p-8 rounded-full mb-8 shadow-2xl">
          <CheckCircle className="h-24 w-24 text-green-600 animate-bounce" />
        </div>
        <h2 className="text-4xl font-black text-gray-900 mb-4">Order Successful!</h2>
        <p className="text-xl text-gray-600 mb-2">Thank you for supporting local farmers.</p>
        <p className="text-gray-500 mb-10 max-w-lg">
          Your order #ORD-{Math.floor(Math.random() * 99999)} has been placed. 
          You just earned <span className="text-green-600 font-bold">{rewardPointsEarned} AgriPoints</span>!
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <button 
            onClick={() => navigate('/dashboard')}
            className="bg-green-700 text-white font-bold px-10 py-4 rounded-2xl hover:bg-green-800 transition-all shadow-xl"
          >
            Track My Order
          </button>
          <button 
            onClick={() => navigate('/marketplace')}
            className="bg-white text-green-700 font-bold px-10 py-4 rounded-2xl border-2 border-green-200 hover:bg-green-50 transition-all"
          >
            Back to Shop
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen py-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-10">
          <button onClick={() => setStep('CART')} className="flex items-center text-gray-600 hover:text-green-700 font-bold transition-colors">
            <ChevronLeft className="h-5 w-5 mr-1" />
            Back
          </button>
          <div className="flex items-center space-x-4">
            <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-sm ${step === 'CART' ? 'bg-green-600 text-white' : 'bg-green-100 text-green-700'}`}>1</div>
            <div className="w-8 h-0.5 bg-gray-200"></div>
            <div className={`flex items-center justify-center h-8 w-8 rounded-full font-bold text-sm ${step === 'PAYMENT' ? 'bg-green-600 text-white' : 'bg-gray-200 text-gray-500'}`}>2</div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {step === 'CART' ? (
              <div className="bg-white rounded-3xl border shadow-sm overflow-hidden">
                <div className="p-8 border-b">
                  <h2 className="text-2xl font-bold">Shopping Cart</h2>
                </div>
                <div className="divide-y">
                  {cart.map(item => (
                    <div key={item.product.id} className="p-8 flex items-center justify-between gap-6 hover:bg-gray-50 transition-colors">
                      <div className="flex items-center space-x-6 flex-grow">
                        <img src={item.product.image} alt={item.product.name} className="w-20 h-20 rounded-2xl object-cover border" />
                        <div>
                          <h3 className="font-bold text-gray-900">{item.product.name}</h3>
                          <p className="text-sm text-gray-500">{item.quantity} x {item.product.unit}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">₹{item.product.price * item.quantity}</p>
                        <button onClick={() => removeFromCart(item.product.id)} className="text-red-500 p-2 hover:bg-red-50 rounded-lg mt-1">
                          <Trash2 className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-3xl border shadow-sm p-8">
                <h2 className="text-2xl font-bold mb-8">Choose Payment Method</h2>
                <div className="space-y-4">
                  <label className={`block p-6 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'UPI' ? 'border-green-600 bg-green-50' : 'border-gray-100 hover:border-green-200'}`}>
                    <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'UPI'} onChange={() => setPaymentMethod('UPI')} />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-white p-3 rounded-xl shadow-sm">
                          <Smartphone className="h-8 w-8 text-green-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">UPI (GPay, PhonePe, Paytm)</p>
                          <p className="text-sm text-gray-500">Pay directly from your bank account</p>
                        </div>
                      </div>
                      {paymentMethod === 'UPI' && <CheckCircle className="h-6 w-6 text-green-600" />}
                    </div>
                  </label>
                  
                  <label className={`block p-6 rounded-2xl border-2 transition-all cursor-pointer ${paymentMethod === 'WALLET' ? 'border-green-600 bg-green-50' : 'border-gray-100 hover:border-green-200'}`}>
                    <input type="radio" name="payment" className="hidden" checked={paymentMethod === 'WALLET'} onChange={() => setPaymentMethod('WALLET')} />
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="bg-white p-3 rounded-xl shadow-sm">
                          <CreditCard className="h-8 w-8 text-green-600" />
                        </div>
                        <div>
                          <p className="font-bold text-gray-900">AgriWallet</p>
                          <p className="text-sm text-gray-500">Balance: ₹{user?.walletBalance}</p>
                        </div>
                      </div>
                      {paymentMethod === 'WALLET' && <CheckCircle className="h-6 w-6 text-green-600" />}
                    </div>
                  </label>
                </div>

                <div className="mt-8 pt-8 border-t flex items-center justify-between text-gray-500 text-sm">
                  <div className="flex items-center">
                    <ShieldCheck className="h-5 w-5 mr-2 text-green-600" />
                    Secure SSL Encrypted Payment
                  </div>
                  <img src="https://upload.wikimedia.org/wikipedia/commons/e/e1/UPI-Logo-vector.svg" alt="UPI" className="h-6" />
                </div>
              </div>
            )}
          </div>

          {/* Order Summary Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-3xl border shadow-sm p-8">
              <h3 className="text-xl font-bold mb-6">Order Summary</h3>
              <div className="space-y-4 mb-6 border-b pb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-bold text-gray-900">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Delivery</span>
                  <span className={`font-bold ${delivery === 0 ? 'text-green-600' : 'text-gray-900'}`}>
                    {delivery === 0 ? 'FREE' : `₹${delivery}`}
                  </span>
                </div>
                {delivery > 0 && (
                  <p className="text-[10px] text-green-600 font-bold uppercase">Add ₹{501 - subtotal} more for Free Delivery!</p>
                )}
              </div>
              <div className="flex justify-between items-center mb-8">
                <span className="text-xl font-bold">Total</span>
                <span className="text-3xl font-black text-green-700">₹{total}</span>
              </div>
              
              <div className="bg-green-50 p-4 rounded-xl border border-green-100 flex items-center mb-8">
                <Award className="h-8 w-8 text-green-600 mr-3" />
                <div>
                  <p className="text-xs font-bold text-green-800">Reward Points</p>
                  <p className="text-sm font-black text-green-900">+{rewardPointsEarned} AgriPoints</p>
                </div>
              </div>

              <button 
                onClick={() => {
                  if (step === 'CART') setStep('PAYMENT');
                  else {
                    clearCart();
                    setStep('SUCCESS');
                  }
                }}
                className="w-full bg-green-700 text-white font-bold py-4 rounded-2xl shadow-xl hover:bg-green-800 transition-all flex items-center justify-center gap-2"
              >
                {step === 'CART' ? 'Proceed to Payment' : `Pay ₹${total}`}
              </button>
            </div>
            
            <p className="text-center text-xs text-gray-400 font-medium">
              By clicking "Pay", you agree to AgriConnect's Terms of Service and Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
