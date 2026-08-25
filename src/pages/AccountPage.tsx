import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { SkinType, Address } from '../types';
import { 
  User, 
  Package, 
  MapPin, 
  Sparkles, 
  Heart, 
  LogOut, 
  Edit3, 
  Plus, 
  Truck, 
  Check, 
  Calendar, 
  Star, 
  ArrowRight, 
  Trash2 
} from 'lucide-react';
import { Modal } from '../components/ui/Modal';

export const AccountPage: React.FC = () => {
  const { user, updateUser, orders, navigateTo, addToast } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'addresses' | 'skin-profile' | 'profile'>('orders');

  // Edit Profile State
  const [isEditProfileOpen, setIsEditProfileOpen] = useState(false);
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [phone, setPhone] = useState(user.phone);
  const [skinType, setSkinType] = useState<SkinType>(user.skinType || 'All Skin Types');

  // Add Address State
  const [isAddAddressOpen, setIsAddAddressOpen] = useState(false);
  const [newStreet, setNewStreet] = useState('');
  const [newApartment, setNewApartment] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newState, setNewState] = useState('');
  const [newPincode, setNewPincode] = useState('');
  const [newType, setNewType] = useState<'Home' | 'Work' | 'Other'>('Home');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUser({
      name,
      email,
      phone,
      skinType
    });
    setIsEditProfileOpen(false);
    addToast('Profile updated!', 'Your personal details were saved.', 'success');
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    const newAddr: Address = {
      id: 'addr-' + Date.now(),
      fullName: name,
      phone: phone,
      email: email,
      street: newStreet,
      apartment: newApartment,
      city: newCity,
      state: newState,
      pincode: newPincode,
      type: newType,
      isDefault: user.savedAddresses.length === 0
    };

    updateUser({
      savedAddresses: [...user.savedAddresses, newAddr]
    });

    setIsAddAddressOpen(false);
    setNewStreet('');
    setNewApartment('');
    setNewCity('');
    setNewState('');
    setNewPincode('');
    addToast('Address added!', 'New shipping address saved.', 'success');
  };

  const handleDeleteAddress = (id: string) => {
    updateUser({
      savedAddresses: user.savedAddresses.filter(a => a.id !== id)
    });
    addToast('Address removed', '', 'info');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Account Profile Header Card */}
      <div className="bg-[#FAF7F2] p-6 sm:p-8 rounded-[2.5rem] border border-[#EAE2D7] flex flex-col md:flex-row md:items-center justify-between gap-6 shadow-sm">
        <div className="flex items-center gap-4 sm:gap-6">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-[#FFFFFF] shadow-md"
          />
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-2xl sm:text-3xl font-medium text-[#2D2A26]">
                {user.name}
              </h1>
              <span className="text-[10px] bg-[#EBF2EC] text-[#3D5A40] font-bold px-2 py-0.5 rounded-full border border-[#D4E3D6]">
                Glow Club Member
              </span>
            </div>
            <p className="text-xs text-[#786D62] mt-0.5">
              {user.email} • {user.phone}
            </p>
            <p className="text-xs text-[#5B785D] font-medium mt-1">
              Skin Profile: <strong className="text-[#2D2A26]">{user.skinType}</strong>
            </p>
          </div>
        </div>

        {/* Glow Loyalty Points Card */}
        <div className="flex items-center gap-4 bg-[#FFFFFF] p-4 rounded-2xl border border-[#E0D5C7] shadow-sm">
          <div className="w-12 h-12 rounded-xl bg-[#FBF4E8] text-[#C59B27] flex items-center justify-center">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <span className="text-[11px] text-[#7A7167] uppercase font-semibold">Glow Points</span>
            <div className="text-xl font-bold text-[#2D2A26]">{user.glowPoints} Points</div>
            <span className="text-[10px] text-[#5B785D]">Worth ₹{Math.round(user.glowPoints / 2)} off next order</span>
          </div>
          <button
            onClick={() => setIsEditProfileOpen(true)}
            className="ml-auto p-2 text-[#7A7167] hover:text-[#2D2A26] hover:bg-[#FAF7F2] rounded-full transition-colors"
            title="Edit Profile"
          >
            <Edit3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Account Navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-[#EAE2D7]">
        <button
          onClick={() => setActiveTab('orders')}
          className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'orders'
              ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-md'
              : 'text-[#5A5148] hover:bg-[#FAF7F2]'
          }`}
        >
          <Package className="w-4 h-4" />
          <span>My Orders ({orders.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('addresses')}
          className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'addresses'
              ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-md'
              : 'text-[#5A5148] hover:bg-[#FAF7F2]'
          }`}
        >
          <MapPin className="w-4 h-4" />
          <span>Saved Addresses ({user.savedAddresses.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('skin-profile')}
          className={`px-5 py-2.5 rounded-full text-xs font-semibold flex items-center gap-2 transition-all shrink-0 ${
            activeTab === 'skin-profile'
              ? 'bg-[#2D2A26] text-[#FAF7F2] shadow-md'
              : 'text-[#5A5148] hover:bg-[#FAF7F2]'
          }`}
        >
          <Sparkles className="w-4 h-4" />
          <span>Skin Ritual Assessment</span>
        </button>
      </div>

      {/* TAB CONTENT: 1. ORDERS */}
      {activeTab === 'orders' && (
        <div className="space-y-6">
          {orders.length === 0 ? (
            <div className="bg-[#FFFFFF] rounded-3xl p-12 text-center border border-[#EFE8DE] shadow-sm max-w-md mx-auto space-y-4">
              <Package className="w-12 h-12 text-[#A89E94] mx-auto" />
              <h3 className="font-serif text-xl font-medium text-[#2D2A26]">No orders placed yet</h3>
              <p className="text-xs text-[#786D62]">Once you order our cold-process soaps, you can track them here in real-time.</p>
              <button
                onClick={() => navigateTo('shop')}
                className="px-6 py-2.5 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold"
              >
                Shop Now
              </button>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="bg-[#FFFFFF] p-6 sm:p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6"
              >
                {/* Order Header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-4 border-b border-[#F0EAE1] gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-[#2D2A26]">Order #{order.orderNumber}</span>
                      <span className="text-[10px] bg-[#EBF2EC] text-[#3D5A40] font-bold px-2 py-0.5 rounded-full">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#7A7167] mt-0.5">
                      Placed on {order.createdAt} • Paid via {order.paymentMethod}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-lg font-bold text-[#2D2A26]">₹{order.total}</span>
                    <p className="text-[11px] text-[#5B785D] font-medium">Est. Delivery: {order.estimatedDelivery}</p>
                  </div>
                </div>

                {/* Items List */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {order.items.map((item, idx) => (
                    <div key={idx} className="flex items-center gap-3 p-3 bg-[#FAF7F2] rounded-2xl border border-[#EAE2D7]">
                      <img
                        src={item.productImage}
                        alt={item.productName}
                        className="w-14 h-14 rounded-xl object-cover bg-[#FFFFFF]"
                      />
                      <div className="min-w-0">
                        <h4 className="font-serif text-xs sm:text-sm font-semibold text-[#2D2A26] truncate">
                          {item.productName}
                        </h4>
                        <p className="text-[11px] text-[#7A7167]">Weight: {item.weight} • Qty: {item.quantity}</p>
                        <p className="text-xs font-bold text-[#2D2A26] mt-0.5">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tracking Progress */}
                <div className="pt-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#2D2A26] mb-3">
                    <Truck className="w-4 h-4 text-[#5B785D]" /> Live Dispatch Status
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
                    {order.trackingSteps.map((step, i) => (
                      <div
                        key={i}
                        className={`p-2.5 rounded-xl border ${
                          step.completed
                            ? 'bg-[#EBF2EC] border-[#D4E3D6] text-[#3D5A40] font-semibold'
                            : 'bg-[#FAF7F2] border-[#EFE8DE] text-[#A89E94]'
                        }`}
                      >
                        <span className="block text-[11px] font-bold">{step.status}</span>
                        <span className="text-[10px] opacity-80">{step.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* TAB CONTENT: 2. SAVED ADDRESSES */}
      {activeTab === 'addresses' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-serif text-xl font-medium text-[#2D2A26]">Your Delivery Locations</h3>
            <button
              onClick={() => setIsAddAddressOpen(true)}
              className="px-4 py-2 bg-[#2D2A26] text-[#FAF7F2] text-xs font-semibold rounded-full flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" /> Add New Address
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {user.savedAddresses.map((addr) => (
              <div
                key={addr.id}
                className="bg-[#FFFFFF] p-6 rounded-3xl border border-[#EFE8DE] shadow-sm flex flex-col justify-between space-y-4"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#2D2A26] bg-[#FAF7F2] px-2.5 py-1 rounded-full border border-[#EAE2D7]">
                      {addr.type}
                    </span>
                    {addr.isDefault && (
                      <span className="text-[10px] text-[#3D5A40] bg-[#EBF2EC] font-bold px-2 py-0.5 rounded-full">
                        Default
                      </span>
                    )}
                  </div>

                  <div className="mt-3 text-xs text-[#5A5148] space-y-1">
                    <p className="font-bold text-[#2D2A26]">{addr.fullName}</p>
                    <p>{addr.street}</p>
                    {addr.apartment && <p>{addr.apartment}</p>}
                    <p>{addr.city}, {addr.state} - {addr.pincode}</p>
                    <p className="pt-1 text-[#7A7167]">Phone: {addr.phone}</p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#F0EAE1] flex justify-end">
                  <button
                    onClick={() => handleDeleteAddress(addr.id)}
                    className="text-xs text-[#8C4242] hover:underline flex items-center gap-1 font-semibold"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB CONTENT: 3. SKIN RITUAL ASSESSMENT */}
      {activeTab === 'skin-profile' && (
        <div className="bg-[#FFFFFF] p-8 rounded-3xl border border-[#EFE8DE] shadow-sm space-y-6 max-w-2xl mx-auto">
          <div className="text-center space-y-2">
            <span className="text-xs uppercase tracking-widest font-semibold text-[#5B785D]">
              Personalized Recommendation Engine
            </span>
            <h3 className="font-serif text-2xl font-medium text-[#2D2A26]">
              Your Skin Assessment
            </h3>
            <p className="text-xs text-[#786D62]">
              Select your skin concerns to help us curate cold-process bars enriched with specific botanicals.
            </p>
          </div>

          <div className="space-y-4 pt-4">
            <div>
              <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-2">
                Primary Skin Type
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(['Dry Skin', 'Oily & Acne-Prone', 'Sensitive Skin', 'Combination Skin', 'Dull & Pigmented'] as SkinType[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => {
                      updateUser({ skinType: st });
                      addToast('Skin preference updated!', `Tailored for ${st}`, 'info');
                    }}
                    className={`p-3 rounded-2xl border text-xs font-medium text-left transition-all ${
                      user.skinType === st
                        ? 'bg-[#EBF2EC] border-[#3D5A40] text-[#3D5A40] font-bold ring-1 ring-[#3D5A40]'
                        : 'bg-[#FAF7F2] border-[#EAE2D7] text-[#5A5148] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#F0EAE1]">
              <button
                onClick={() => navigateTo('shop', undefined, 'All')}
                className="w-full py-3.5 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold shadow-md flex items-center justify-center gap-2"
              >
                <span>View Products Tailored for {user.skinType}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Profile Modal */}
      <Modal isOpen={isEditProfileOpen} onClose={() => setIsEditProfileOpen(false)} title="Edit Personal Details">
        <form onSubmit={handleSaveProfile} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Full Name</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Mobile Phone</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsEditProfileOpen(false)}
              className="px-4 py-2 border border-[#D9CFC4] rounded-full text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold"
            >
              Save Profile
            </button>
          </div>
        </form>
      </Modal>

      {/* Add Address Modal */}
      <Modal isOpen={isAddAddressOpen} onClose={() => setIsAddAddressOpen(false)} title="Add Delivery Address">
        <form onSubmit={handleAddAddress} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Address Label</label>
            <div className="flex gap-2">
              {(['Home', 'Work', 'Other'] as const).map(t => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setNewType(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold border ${
                    newType === t ? 'bg-[#2D2A26] text-white border-[#2D2A26]' : 'bg-[#FAF7F2] text-[#423C36] border-[#E0D5C7]'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Street Address *</label>
            <input
              type="text"
              required
              value={newStreet}
              onChange={(e) => setNewStreet(e.target.value)}
              placeholder="e.g. 402, Lotus Serenity"
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Apartment / Landmark</label>
            <input
              type="text"
              value={newApartment}
              onChange={(e) => setNewApartment(e.target.value)}
              placeholder="Near Metro Station"
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">City *</label>
              <input
                type="text"
                required
                value={newCity}
                onChange={(e) => setNewCity(e.target.value)}
                placeholder="Mumbai"
                className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">Pincode *</label>
              <input
                type="text"
                required
                value={newPincode}
                onChange={(e) => setNewPincode(e.target.value)}
                placeholder="400001"
                className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1">State *</label>
            <input
              type="text"
              required
              value={newState}
              onChange={(e) => setNewState(e.target.value)}
              placeholder="Maharashtra"
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3 py-2 text-xs text-[#2D2A26]"
            />
          </div>

          <div className="pt-2 flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setIsAddAddressOpen(false)}
              className="px-4 py-2 border border-[#D9CFC4] rounded-full text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 bg-[#2D2A26] text-[#FAF7F2] rounded-full text-xs font-semibold"
            >
              Add Address
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
