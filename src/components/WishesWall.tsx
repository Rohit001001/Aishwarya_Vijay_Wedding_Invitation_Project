import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, Send, Sparkles, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { weddingData, Wish } from '../data/weddingData';

export const WishesWall: React.FC = () => {
  const STORAGE_KEY = 'wedding_wishes_aishwarya_vijay';

  const [wishes, setWishes] = useState<Wish[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Fallback
    }
    return weddingData.initialWishes;
  });

  const [name, setName] = useState('');
  const [relation, setRelation] = useState('');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishes));
    } catch {
      // ignore
    }
  }, [wishes]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setIsSubmitting(true);

    const newWish: Wish = {
      id: Date.now().toString(),
      name: name.trim(),
      relation: relation.trim() || 'Well-wisher & Friend',
      message: message.trim(),
      date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
      likes: 1,
    };

    setWishes((prev) => [newWish, ...prev]);
    setName('');
    setRelation('');
    setMessage('');
    setIsSubmitting(false);
    setSuccessMsg(true);

    // Festive Confetti burst
    confetti({
      particleCount: 80,
      spread: 90,
      origin: { y: 0.65 },
      colors: ['#D4AF37', '#8B1E2D', '#F59E0B', '#E6CA65', '#B8324D'],
    });

    setTimeout(() => {
      setSuccessMsg(false);
    }, 4000);
  };

  const handleLike = (id: string) => {
    setWishes((prev) =>
      prev.map((w) => (w.id === id ? { ...w, likes: w.likes + 1 } : w))
    );
  };

  return (
    <section id="wishes" className="relative py-28 bg-gradient-to-b from-[#FAF7F2] via-white to-[#FAF7F2] text-maroon-950 overflow-hidden bg-jaali-pattern">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-400 text-gold-900 text-xs font-cinzel font-bold uppercase tracking-[0.2em] mb-3 shadow-sm">
            <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />
            <span>Digital Royal Guestbook</span>
          </div>
          
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-maroon-950 tracking-tight">
            Wishes &amp; Blessings Wall
          </h2>
          <p className="font-sans text-xs sm:text-sm text-maroon-700/85 mt-2.5 max-w-md mx-auto leading-relaxed">
            Leave your warmest blessings and love for Aishwarya &amp; Vijay Kumar as they begin their sacred journey together.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* FORM (5 Cols) */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-9 royal-card-elevated shadow-xl">
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-maroon-950 mb-1 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-gold-600" />
              <span>Send Your Blessings</span>
            </h3>
            <p className="text-xs text-maroon-600 mb-6 font-sans">
              Your greeting will be posted instantly on the public family guestbook wall.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-cinzel font-bold text-maroon-950 uppercase tracking-wider mb-1.5">
                  Your Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Anand Kulkarni"
                  className="w-full px-4 py-3 rounded-xl border border-gold-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 bg-[#FAF7F2]/60 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-bold text-maroon-950 uppercase tracking-wider mb-1.5">
                  Relationship / City
                </label>
                <input
                  type="text"
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  placeholder="e.g. Childhood Friend, Dharwad / Amberkar Family"
                  className="w-full px-4 py-3 rounded-xl border border-gold-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 bg-[#FAF7F2]/60 font-sans"
                />
              </div>

              <div>
                <label className="block text-xs font-cinzel font-bold text-maroon-950 uppercase tracking-wider mb-1.5">
                  Your Blessing Message *
                </label>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="May Lord Venkateshwara and Bhavani Mata shower endless happiness, prosperity, and harmony upon you both..."
                  className="w-full px-4 py-3 rounded-xl border border-gold-300 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 bg-[#FAF7F2]/60 resize-none font-sans"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-gradient-to-r from-gold-500 via-amber-500 to-gold-600 hover:from-gold-600 hover:to-amber-700 text-maroon-950 font-cinzel text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-gold-glow transition-all hover:scale-[1.01]"
              >
                <Send className="w-4 h-4" />
                <span>Post Blessing to Wall</span>
              </button>

              {successMsg && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 text-xs text-center font-bold font-sans animate-in fade-in">
                  🎉 Thank you! Your warm blessing has been posted with celebratory joy!
                </div>
              )}
            </form>
          </div>

          {/* WISHES FEED (7 Cols) */}
          <div className="lg:col-span-7 space-y-4 max-h-[620px] overflow-y-auto pr-2">
            <div className="flex items-center justify-between px-1 text-xs font-cinzel text-maroon-700 pb-1">
              <span className="font-bold uppercase tracking-wider flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-gold-600" />
                <span>Guest Wishes ({wishes.length})</span>
              </span>
              <span className="text-xs text-maroon-600 font-sans">Auto-saved</span>
            </div>

            <AnimatePresence>
              {wishes.map((wish) => (
                <motion.div
                  key={wish.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="bg-white rounded-2xl p-6 royal-card shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <h4 className="font-serif text-base font-bold text-maroon-950">
                          {wish.name}
                        </h4>
                        <span className="text-xs text-gold-800 font-cinzel font-bold tracking-wider block">
                          {wish.relation}
                        </span>
                      </div>
                      <span className="text-xs text-maroon-600 font-sans">
                        {wish.date}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-maroon-800 font-sans leading-relaxed mt-2.5 italic">
                      &ldquo;{wish.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-gold-200/60 flex items-center justify-end">
                    <button
                      onClick={() => handleLike(wish.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-bold transition-all"
                      title="Send Love"
                    >
                      <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                      <span>{wish.likes}</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
};
