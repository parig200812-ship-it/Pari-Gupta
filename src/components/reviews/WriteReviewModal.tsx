import React, { useState } from 'react';
import { useShop } from '../../context/ShopContext';
import { Modal } from '../ui/Modal';
import { RatingStars } from '../ui/RatingStars';
import { Product, SkinType } from '../../types';
import { Sparkles, Heart } from 'lucide-react';

interface WriteReviewModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export const WriteReviewModal: React.FC<WriteReviewModalProps> = ({ product, isOpen, onClose }) => {
  const { addReview, user, addToast } = useShop();

  const [rating, setRating] = useState(5);
  const [userName, setUserName] = useState(user.name || '');
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [skinType, setSkinType] = useState<SkinType>(user.skinType || 'All Skin Types');

  const skinTypes: SkinType[] = [
    'All Skin Types',
    'Dry Skin',
    'Oily & Acne-Prone',
    'Sensitive Skin',
    'Combination Skin',
    'Dull & Pigmented'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !comment.trim()) {
      addToast('Please enter your name and review', '', 'warning');
      return;
    }

    addReview(product.id, {
      userName: userName.trim(),
      userAvatar: user.avatar,
      rating,
      title: title.trim() || 'Wonderful handmade soap!',
      comment: comment.trim(),
      verifiedPurchase: true,
      skinType,
      helpfulCount: 1
    });

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Write a Customer Review" maxWidth="lg">
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Info Preview */}
        <div className="flex items-center gap-3 p-3 bg-[#FAF7F2] rounded-2xl border border-[#EFE8DE]">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-12 h-12 rounded-xl object-cover"
          />
          <div>
            <h4 className="font-serif text-sm font-semibold text-[#2D2A26]">
              {product.name}
            </h4>
            <p className="text-xs text-[#7A7167]">
              {product.tagline}
            </p>
          </div>
        </div>

        {/* Interactive Rating Selector */}
        <div>
          <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-2">
            Overall Rating *
          </label>
          <div className="flex items-center gap-3">
            <RatingStars rating={rating} size="lg" interactive onRate={setRating} />
            <span className="text-sm font-bold text-[#2D2A26]">{rating} out of 5 stars</span>
          </div>
        </div>

        {/* User Name & Skin Type */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              placeholder="e.g. Priya M."
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
              Your Skin Type
            </label>
            <select
              value={skinType}
              onChange={(e) => setSkinType(e.target.value as SkinType)}
              className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
            >
              {skinTypes.map(st => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Review Headline */}
        <div>
          <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
            Review Title
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="e.g. Heavenly natural rose fragrance and super soft lather!"
            className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl px-3.5 py-2.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26]"
          />
        </div>

        {/* Detailed Comment */}
        <div>
          <label className="block text-xs font-semibold text-[#423C36] uppercase tracking-wider mb-1.5">
            Your Experience & Skin Results *
          </label>
          <textarea
            required
            rows={4}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Share how the soap felt on your skin, its lather, aroma, or how it helped your routine..."
            className="w-full bg-[#FAF7F2] border border-[#E0D5C7] rounded-xl p-3.5 text-xs text-[#2D2A26] focus:outline-none focus:border-[#2D2A26] resize-none"
          />
        </div>

        {/* Actions */}
        <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#F0EAE1]">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2.5 rounded-full border border-[#E0D5C7] text-xs font-semibold text-[#665D55] hover:bg-[#FAF7F2]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-6 py-2.5 rounded-full bg-[#2D2A26] hover:bg-[#403B34] text-[#FAF7F2] text-xs font-semibold shadow-md transition-all"
          >
            Submit Verified Review
          </button>
        </div>
      </form>
    </Modal>
  );
};
