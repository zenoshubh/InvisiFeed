"use client";

import { motion } from "motion/react";

export default function CouponFormModal({
  isOpen,
  couponData,
  errors = {},
  onClose,
  onCouponChange,
  onSave,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#1A1A1A] p-8 rounded-2xl w-full max-w-md border border-yellow-400/20 shadow-2xl"
      >
        <h2 className="text-2xl font-bold mb-6 text-yellow-400">
          Create Coupon
        </h2>
        <div className="flex flex-col gap-5">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Coupon Code
            </label>
            <input
              type="text"
              value={couponData.couponCode}
              onChange={(e) =>
                onCouponChange({
                  ...couponData,
                  couponCode: e.target.value.toUpperCase(),
                })
              }
              className={`w-full px-4 py-3 bg-[#0A0A0A] border rounded-xl text-white focus:outline-none focus:ring-1 transition-all duration-300 ${
                errors.couponCode
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                  : "border-yellow-400/20 focus:border-yellow-400 focus:ring-yellow-400/30"
              }`}
              placeholder="Enter coupon code (e.g. SAVE10)"
            />
            {errors.couponCode && (
              <p className="text-xs text-red-400 mt-1.5">{errors.couponCode}</p>
            )}
            <p className="text-xs text-gray-400 mt-2">
              3-10 uppercase letters and numbers only. This coupon code will go
              under slight modification for security purposes.
            </p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Description
            </label>
            <textarea
              value={couponData.description}
              onChange={(e) =>
                onCouponChange({
                  ...couponData,
                  description: e.target.value,
                })
              }
              className={`w-full px-4 py-3 bg-[#0A0A0A] border rounded-xl text-white focus:outline-none focus:ring-1 transition-all duration-300 ${
                errors.description
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                  : "border-yellow-400/20 focus:border-yellow-400 focus:ring-yellow-400/30"
              }`}
              placeholder="Enter coupon description (min 10 characters)"
              rows="3"
            />
            {errors.description && (
              <p className="text-xs text-red-400 mt-1.5">
                {errors.description}
              </p>
            )}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Expiry (in days)
            </label>
            <input
              type="number"
              value={couponData.expiryDays}
              onChange={(e) =>
                onCouponChange({
                  ...couponData,
                  expiryDays: e.target.value,
                })
              }
              className={`w-full px-4 py-3 bg-[#0A0A0A] border rounded-xl text-white focus:outline-none focus:ring-1 transition-all duration-300 ${
                errors.expiryDays
                  ? "border-red-500 focus:border-red-500 focus:ring-red-500/30"
                  : "border-yellow-400/20 focus:border-yellow-400 focus:ring-yellow-400/30"
              }`}
              min="1"
              max="365"
            />
            {errors.expiryDays && (
              <p className="text-xs text-red-400 mt-1.5">{errors.expiryDays}</p>
            )}
          </div>
        </div>
        <div className="flex justify-end gap-3 mt-8">
          <button
            onClick={onClose}
            className="px-5 py-2.5 text-gray-300 hover:text-white transition-colors cursor-pointer"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className="px-5 py-2.5 bg-yellow-400 text-gray-900 rounded-xl hover:bg-yellow-500 transition-all duration-300 cursor-pointer"
          >
            Save
          </button>
        </div>
      </motion.div>
    </div>
  );
}
