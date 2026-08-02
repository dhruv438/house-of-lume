'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff } from 'lucide-react';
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

export default function ResetPasswordPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(false);

  // Password strength calculation
  const getPasswordStrength = (pass: string) => {
    let score = 0;
    if (!pass) return { score, label: '', color: 'bg-transparent' };
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^A-Za-z0-9]/.test(pass)) score += 1;

    if (score === 1) return { score, label: 'Weak', color: 'bg-red-500' };
    if (score === 2) return { score, label: 'Fair', color: 'bg-orange-400' };
    if (score === 3) return { score, label: 'Good', color: 'bg-yellow-400' };
    if (score === 4) return { score, label: 'Strong', color: 'bg-green-500' };
    return { score: 0, label: 'Too short', color: 'bg-red-500' };
  };

  const strength = getPasswordStrength(password);
  const supabase = createClient();

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      setLoading(false);
      return;
    }

    if (password.length < 8) {
      setError("Password must be at least 8 characters long");
      setLoading(false);
      return;
    }

    try {
      const { error } = await supabase.auth.updateUser({
        password: password
      });

      if (error) throw error;

      setSuccess('Password updated successfully! Redirecting to login...');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to update password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-body relative" style={{ padding: '16px' }}>
      <BalatroBackground />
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
              Secure<br />Account
            </h2>
            <p className="text-white text-sm mt-4 max-w-xs leading-relaxed font-medium" style={{ color: '#ffffff' }}>
              Create a new, strong password to secure your account.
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
              Set New Password
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-white/80 lg:text-(--muted) text-sm drop-shadow-sm lg:drop-shadow-none"
              style={{ marginBottom: '32px' }}
            >
              Please enter your new password below. Ensure it is at least 8 characters long.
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
            <motion.form variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleUpdate}>
              <div className="relative">
                <Input
                  id="password"
                  label="New Password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-foreground/40 hover:text-foreground/80 transition-colors"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{ top: '48px', right: '12px', color: 'var(--muted)' }}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              {/* Password strength indicator */}
              {password.length > 0 && (
                <div className="mt-1" style={{ marginTop: '-12px', marginBottom: '8px' }}>
                  <div className="flex gap-1 h-1.5 w-full rounded-full overflow-hidden bg-gray-200" style={{ backgroundColor: 'var(--border-color)' }}>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className={`h-full flex-1 transition-all duration-300 ${
                          strength.score >= i ? strength.color : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] uppercase tracking-widest mt-2 font-semibold" style={{ color: 'var(--muted)' }}>
                    {strength.label}
                  </p>
                </div>
              )}

              <div className="relative">
                <Input
                  id="confirmPassword"
                  label="Confirm Password"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-foreground/40 hover:text-foreground/80 transition-colors"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                  style={{ top: '48px', right: '12px', color: 'var(--muted)' }}
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading || !!success}
                className="btn btn-primary btn-full"
                style={{ marginTop: '16px' }}
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </motion.form>

          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
