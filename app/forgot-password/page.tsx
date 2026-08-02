'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { motion } from 'framer-motion';
import { ImageSlider } from '@/components/ui/image-slider';
import Input from '@/components/ui/Input';
import { createClient } from '@/lib/supabase/client';
import BalatroBackground from '@/components/ui/BalatroBackground';

const sliderImages = [
  'https://krzporrcpiiffsukorny.supabase.co/storage/v1/object/public/slider/auth/1.png',
  'https://krzporrcpiiffsukorny.supabase.co/storage/v1/object/public/slider/auth/2.png',
  'https://krzporrcpiiffsukorny.supabase.co/storage/v1/object/public/slider/auth/3.png',
  'https://krzporrcpiiffsukorny.supabase.co/storage/v1/object/public/slider/auth/4.png',
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.12, delayChildren: 0.15 },
  },
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { type: 'spring' as const, stiffness: 90, damping: 14 },
  },
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  const supabase = createClient();

  const handleReset = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) throw error;

      setSuccess('Check your email for the password reset link!');
    } catch (err: any) {
      setError(err.message || 'Failed to send reset email');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-body relative" style={{ padding: '16px' }}>
      <BalatroBackground />
      <Link 
        href="/login" 
        className="absolute top-4 left-4 md:top-8 md:left-8 z-50 flex items-center justify-center w-10 h-10 rounded-full bg-(--surface-container)/80 backdrop-blur-sm text-(--on-surface) hover:bg-(--surface-container) transition-all"
        aria-label="Back to login"
      >
        <ArrowLeft size={20} strokeWidth={1.5} />
      </Link>
      <motion.div
        className="w-full max-w-5xl min-h-[600px] grid grid-cols-1 lg:grid-cols-2 overflow-hidden shadow-2xl border border-(--border-color) rounded-3xl"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* ── Left: Image Slider ─────────────────────────────── */}
        <div className="hidden lg:block relative h-full min-h-[600px]">
          <ImageSlider images={sliderImages} interval={4500} className="h-full" />
          {/* Brand overlay */}
          <div className="absolute inset-0 flex flex-col justify-end items-center pb-20 px-10 pointer-events-none z-10 text-center drop-shadow-2xl bg-linear-to-t from-black/70 via-black/20 to-transparent">
            <p className="font-display text-white/90 text-xs uppercase tracking-[0.2em] mb-2 font-semibold">
              House of Lume
            </p>
            <h2 className="font-display text-5xl text-white leading-tight font-medium" style={{ color: '#ffffff' }}>
              Account<br />Recovery
            </h2>
            <p className="text-white text-sm mt-4 max-w-xs leading-relaxed font-medium" style={{ color: '#ffffff' }}>
              Don't worry, it happens to the best of us. Let's get you back in.
            </p>
          </div>
        </div>

        {/* ── Right: Form ────────────────────────────────────── */}
        <div className="flex flex-col items-center justify-center bg-transparent lg:bg-(--cream) relative" style={{ padding: '40px 24px' }}>
          <motion.div
            className="w-full max-w-sm"
            style={{ width: '100%', maxWidth: '384px' }}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Mobile brand */}
            <motion.p
              variants={itemVariants}
              className="lg:hidden font-display text-xl text-charcoal mb-8"
            >
              House of Lume
            </motion.p>

            <motion.h1
              variants={itemVariants}
              className="font-display text-3xl md:text-4xl text-white lg:text-(--on-surface) drop-shadow-md lg:drop-shadow-none"
              style={{ marginBottom: '12px' }}
            >
              Forgot Password
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-white/80 lg:text-(--muted) text-sm drop-shadow-sm lg:drop-shadow-none"
              style={{ marginBottom: '32px' }}
            >
              Enter the email address associated with your account, and we'll send you a link to reset your password.
            </motion.p>

            {/* Error / Success */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3 bg-red-50 text-red-600 text-sm border border-red-200"
              >
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 p-3 bg-green-50 text-green-700 text-sm border border-green-200"
              >
                {success}
              </motion.div>
            )}

            {/* Form */}
            <motion.form variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleReset}>
              <Input
                id="email"
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <button
                type="submit"
                disabled={loading || !!success}
                className="btn btn-primary btn-full"
                style={{ marginTop: '16px' }}
              >
                {loading ? 'Sending Link...' : 'Send Reset Link'}
              </button>
            </motion.form>

            <motion.div variants={itemVariants} className="mt-8 pt-8 border-t border-(--border-color) text-center">
              <Link 
                href="/login" 
                className="inline-flex items-center justify-center gap-2 text-xs uppercase tracking-widest text-(--muted) hover:text-(--gold-accent) transition-colors font-semibold"
              >
                <ArrowLeft size={14} />
                Return to Login
              </Link>
            </motion.div>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
