import React, { useState } from 'react';
import { X, Coffee, Plus, Minus, MessageCircle, Check, Sparkles } from 'lucide-react';
import { MenuItem } from '../types';

interface ItemModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export const ItemModal: React.FC<ItemModalProps> = ({ item, onClose }) => {
  if (!item) return null;

  const [selectedSize, setSelectedSize] = useState<'regular' | 'large' | 'single'>(
    item.singlePrice !== undefined ? 'single' : 'regular'
  );
  const [selectedAddOns, setSelectedAddOns] = useState<string[]>([]);
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);

  const basePrice =
    selectedSize === 'single'
      ? item.singlePrice || 0
      : selectedSize === 'large'
      ? item.largePrice || item.regularPrice || 0
      : item.regularPrice || 0;

  const addOnCost = selectedAddOns.length * 80;
  const totalPrice = (basePrice + addOnCost) * quantity;

  const toggleAddOn = (addOn: string) => {
    if (selectedAddOns.includes(addOn)) {
      setSelectedAddOns(selectedAddOns.filter((a) => a !== addOn));
    } else {
      setSelectedAddOns([...selectedAddOns, addOn]);
    }
  };

  const handleWhatsAppOrder = () => {
    const sizeText =
      selectedSize === 'single' ? '' : selectedSize === 'large' ? ' (Large)' : ' (Regular)';
    const addOnsText =
      selectedAddOns.length > 0 ? ` with ${selectedAddOns.join(', ')}` : '';
    const message = `Hello Crema & Co.! I'd like to order: ${quantity}x ${item.name}${sizeText}${addOnsText} - Total: ৳${totalPrice}. Please confirm takeaway availability at Level 3, Hena Suvastu Skyline.`;

    const url = `https://wa.me/8801711000000?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div
      id="item-detail-modal"
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-[#EAE3D8] relative animate-in zoom-in-95 duration-200 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          id="item-modal-close-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/80 backdrop-blur-md text-[#2D2520] hover:bg-white shadow-xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Optional Image */}
        {item.image ? (
          <div className="relative h-56 bg-[#FAF7F2] shrink-0">
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-3 left-3 bg-[#16425B]/90 backdrop-blur-md text-white text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">
              {item.categoryName}
            </div>
          </div>
        ) : (
          <div className="h-28 bg-gradient-to-r from-[#16425B] to-[#0A3641] flex items-center px-6 text-white shrink-0">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#92C4DD] font-semibold">
                {item.categoryName}
              </span>
              <h3 className="font-serif text-2xl font-bold">{item.name}</h3>
            </div>
          </div>
        )}

        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {item.image && (
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-[#92C4DD]">
                {item.categoryName}
              </span>
              <h3 className="font-serif text-2xl font-bold text-[#16425B]">
                {item.name}
              </h3>
            </div>
          )}

          {item.description && (
            <p className="text-xs sm:text-sm text-[#6F6057] leading-relaxed">
              {item.description}
            </p>
          )}

          {/* Size Selection (if Regular/Large available) */}
          {item.singlePrice === undefined && (item.regularPrice || item.largePrice) && (
            <div className="space-y-2">
              <label className="block text-xs font-bold text-[#16425B] uppercase tracking-wider">
                Select Size
              </label>
              <div className="grid grid-cols-2 gap-3">
                {item.regularPrice !== undefined && (
                  <button
                    type="button"
                    onClick={() => setSelectedSize('regular')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedSize === 'regular'
                        ? 'border-[#16425B] bg-[#EBF4F9] text-[#16425B]'
                        : 'border-[#EAE3D8] hover:border-[#92C4DD]'
                    }`}
                  >
                    <div className="text-xs font-bold">Regular (R)</div>
                    <div className="font-serif text-base font-bold mt-0.5">৳ {item.regularPrice}</div>
                  </button>
                )}

                {item.largePrice !== undefined && (
                  <button
                    type="button"
                    onClick={() => setSelectedSize('large')}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      selectedSize === 'large'
                        ? 'border-[#16425B] bg-[#EBF4F9] text-[#16425B]'
                        : 'border-[#EAE3D8] hover:border-[#92C4DD]'
                    }`}
                  >
                    <div className="text-xs font-bold">Large (L)</div>
                    <div className="font-serif text-base font-bold mt-0.5">৳ {item.largePrice}</div>
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Add-ons for drinks */}
          {item.category !== 'cake-slices' &&
            item.category !== 'cupcakes' &&
            item.category !== 'brownies' &&
            item.category !== 'cookies' &&
            item.category !== 'add-ons' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#16425B] uppercase tracking-wider">
                  Custom Add-ons (+৳ 80 each)
                </label>
                <div className="space-y-2">
                  {['Extra Shot', 'Extra Syrup', 'Add Icecream'].map((addon) => {
                    const isChecked = selectedAddOns.includes(addon);
                    return (
                      <button
                        key={addon}
                        type="button"
                        onClick={() => toggleAddOn(addon)}
                        className={`w-full flex items-center justify-between p-2.5 rounded-xl border text-xs font-medium transition-all ${
                          isChecked
                            ? 'border-[#92C4DD] bg-[#EBF4F9] text-[#16425B]'
                            : 'border-[#EAE3D8] text-[#5C4E46] hover:bg-[#FAF8F5]'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div
                            className={`w-4 h-4 rounded flex items-center justify-center border ${
                              isChecked
                                ? 'bg-[#16425B] border-[#16425B] text-white'
                                : 'border-[#CBD5E1]'
                            }`}
                          >
                            {isChecked && <Check className="w-3 h-3" />}
                          </div>
                          <span>{addon}</span>
                        </div>
                        <span className="font-mono text-[#8C7D75]">+৳ 80</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          {/* Quantity Controls */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F2ECE1]">
            <span className="text-xs font-bold uppercase tracking-wider text-[#16425B]">Quantity</span>
            <div className="flex items-center gap-3 bg-[#FAF8F5] p-1 rounded-xl border border-[#E8E0D5]">
              <button
                type="button"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#16425B] shadow-2xs hover:bg-[#F2ECE1]"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="font-mono font-bold text-sm text-[#16425B] w-4 text-center">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity(quantity + 1)}
                className="w-7 h-7 rounded-lg bg-white flex items-center justify-center text-[#16425B] shadow-2xs hover:bg-[#F2ECE1]"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Footer Order Button */}
        <div className="p-5 bg-[#FAF8F5] border-t border-[#EAE3D8] flex items-center justify-between gap-4 shrink-0">
          <div>
            <span className="text-[10px] uppercase font-bold text-[#8C7D75]">Total Estimate</span>
            <div className="font-serif text-2xl font-bold text-[#16425B]">৳ {totalPrice}</div>
          </div>

          <button
            id="item-whatsapp-order-btn"
            type="button"
            onClick={handleWhatsAppOrder}
            className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-5 rounded-2xl bg-[#16425B] hover:bg-[#0E2E40] text-white text-xs font-bold shadow-xs transition-all cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 text-[#92C4DD]" />
            <span>Order / Inquire via WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
