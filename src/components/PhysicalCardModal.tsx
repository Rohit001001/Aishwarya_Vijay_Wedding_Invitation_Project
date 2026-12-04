import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles } from 'lucide-react';

interface PhysicalCardModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PhysicalCardModal: React.FC<PhysicalCardModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<'inner' | 'front'>('inner');

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-4xl bg-maroon-950 rounded-3xl border-2 border-gold-400 p-4 sm:p-6 shadow-2xl z-10 text-white max-h-[92vh] flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between pb-3 border-b border-gold-500/30">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-gold-400" />
              <h3 className="font-serif text-lg sm:text-xl font-bold text-gold-200">
                Original Printed Invitation Card
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-gold-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center justify-center gap-2 my-3">
            <button
              onClick={() => setActiveTab('inner')}
              className={`px-4 py-1.5 rounded-full text-xs font-cinzel font-semibold tracking-wider transition-all ${
                activeTab === 'inner'
                  ? 'bg-gold-500 text-maroon-950 shadow-md font-bold'
                  : 'bg-maroon-900/60 text-gold-300 hover:bg-maroon-800'
              }`}
            >
              Inner Card (Ceremony Details &amp; Muhurat)
            </button>
            <button
              onClick={() => setActiveTab('front')}
              className={`px-4 py-1.5 rounded-full text-xs font-cinzel font-semibold tracking-wider transition-all ${
                activeTab === 'front'
                  ? 'bg-gold-500 text-maroon-950 shadow-md font-bold'
                  : 'bg-maroon-900/60 text-gold-300 hover:bg-maroon-800'
              }`}
            >
              Front Cover (Jadhav Family &amp; QR Code)
            </button>
          </div>

          {/* Image Display */}
          <div className="relative flex-1 overflow-auto rounded-2xl bg-black/60 p-2 flex items-center justify-center min-h-[350px]">
            {activeTab === 'inner' ? (
              <img
                src="/assets/card-inner.jpg"
                alt="Original Wedding Card Inner Details"
                className="max-h-[65vh] w-auto object-contain rounded-lg border border-gold-400/40 shadow-xl"
              />
            ) : (
              <img
                src="/assets/card-front.jpg"
                alt="Original Wedding Card Front Cover"
                className="max-h-[65vh] w-auto object-contain rounded-lg border border-gold-400/40 shadow-xl"
              />
            )}
          </div>

          {/* Footer note */}
          <div className="mt-3 text-center text-xs text-gold-300/80 font-sans">
            Scanned directly from the auspicious wedding card of Aishwarya &amp; Vijay Kumar.
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
