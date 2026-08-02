'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Eye, EyeOff, ArrowLeft } from 'lucide-react';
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

export default function RegisterPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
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

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      const { data, error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: name,
          },
        },
      });

      if (authError) throw authError;

      setSuccess('Account created successfully! Please sign in.');
      setTimeout(() => {
        window.location.href = '/login';
      }, 2000);
    } catch (err: any) {
      setError(err.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      await supabase.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      });
    } catch (err: any) {
      setError(err.message || 'Failed to sign in with Google');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background font-body relative" style={{ padding: '16px' }}>
      <BalatroBackground />
      <Link 
        href="/" 
        className="absolute top-4 left-4 md:top-8 md:left-8 z-50 flex items-center justify-center w-10 h-10 rounded-full bg-(--surface-container)/80 backdrop-blur-sm text-(--on-surface) hover:bg-(--surface-container) transition-all"
        aria-label="Back to home"
      >
        <ArrowLeft size={20} strokeWidth={1.5} />
      </Link>
      <motion.div
        className="w-full max-w-5xl min-h-175 grid grid-cols-1 lg:grid-cols-2 overflow-hidden shadow-2xl border border-(--border-color) rounded-3xl"
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
      >
        {/* ── Left: Image Slider ─────────────────────────────── */}
        <div className="hidden lg:block relative h-full min-h-175">
          <ImageSlider images={sliderImages} interval={4500} className="h-full" />
          {/* Brand overlay */}
          <div className="absolute inset-0 flex flex-col justify-end items-center pb-20 px-10 pointer-events-none z-10 text-center drop-shadow-2xl bg-linear-to-t from-black/70 via-black/20 to-transparent">
            <p className="font-display text-white/90 text-xs uppercase tracking-[0.2em] mb-2 font-semibold">
              House of Lume
            </p>
            <h2 className="font-display text-5xl text-white leading-tight font-medium" style={{ color: '#ffffff' }}>
              Join Our<br />World
            </h2>
            <p className="text-white text-sm mt-4 max-w-xs leading-relaxed font-medium" style={{ color: '#ffffff' }}>
              Create an account to track orders, save favourites, and discover new collections.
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
              Create Account
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="text-white/80 lg:text-(--muted) text-sm drop-shadow-sm lg:drop-shadow-none"
              style={{ marginBottom: '32px' }}
            >
              Already have an account?{' '}
              <Link href="/login" className="text-white lg:text-(--gold-dark) font-semibold hover:underline drop-shadow-md lg:drop-shadow-none">
                Sign in
              </Link>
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

            {/* Social Auth */}
            <motion.div variants={itemVariants} style={{ marginBottom: '24px' }}>
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 py-4 rounded-lg border border-transparent text-base font-semibold transition-colors duration-200 shadow-sm"
                style={{ backgroundColor: 'rgba(184, 134, 11, 0.15)', color: '#b8860b', minHeight: '52px' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(184, 134, 11, 0.25)'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(184, 134, 11, 0.15)'}
              >
                <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
            </motion.div>

            {/* Divider */}
            <motion.div variants={itemVariants} className="relative" style={{ marginBottom: '32px', marginTop: '32px' }}>
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-(--border-color)" />
              </div>
              <div className="relative flex justify-center">
                <span className="bg-white/60 lg:bg-(--cream) backdrop-blur-md lg:backdrop-blur-none px-3 text-xs uppercase tracking-widest text-black lg:text-(--muted) rounded-full lg:rounded-none font-medium">
                  Or continue with email
                </span>
              </div>
            </motion.div>

            {/* Form */}
            <motion.form variants={itemVariants} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }} onSubmit={handleRegister}>
              <Input
                id="name"
                label="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Input
                id="email"
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <div className="relative">
                <Input
                  id="password"
                  label="Password"
                  type={showPassword ? 'text' : 'password'}
                  hint="Use a strong password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-10 text-(--muted) hover:text-(--on-surface) transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff size={16} strokeWidth={1.5} /> : <Eye size={16} strokeWidth={1.5} />}
                </button>
              </div>

              {/* Password Strength Meter */}
              {password && (
                <div className="flex flex-col gap-1 -mt-3 mb-1">
                  <div className="flex gap-1 h-1 w-full rounded-full overflow-hidden bg-black/10 lg:bg-black/5">
                    {[1, 2, 3, 4].map((level) => (
                      <div
                        key={level}
                        className={`h-full flex-1 transition-colors duration-300 ${
                          strength.score >= level ? strength.color : 'bg-transparent'
                        }`}
                      />
                    ))}
                  </div>
                  <div className="flex justify-between items-center text-[10px] uppercase tracking-wider font-semibold">
                    <span className="text-white/80 lg:text-(--muted)">Min. 8 chars</span>
                    <span className={
                      strength.score <= 1 ? 'text-red-500' :
                      strength.score === 2 ? 'text-orange-400' :
                      strength.score === 3 ? 'text-yellow-500' :
                      'text-green-500'
                    }>
                      {strength.label}
                    </span>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="btn btn-primary btn-full"
                style={{ marginTop: '16px' }}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </button>
            </motion.form>

            {/* Legal */}
            <motion.p
              variants={itemVariants}
              className="text-[10px] text-(--muted) text-center uppercase tracking-widest leading-relaxed"
              style={{ marginTop: '32px' }}
            >
              By creating an account, you agree to our{' '}
              <Link href="/terms-and-conditions" className="text-(--gold-dark) font-semibold hover:underline">
                Terms
              </Link>
              {' '}and{' '}
              <Link href="/privacy-policy" className="text-(--gold-dark) font-semibold hover:underline">
                Privacy Policy
              </Link>
            </motion.p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}
