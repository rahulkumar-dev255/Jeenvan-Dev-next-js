
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { CalendarDays, Eye, EyeOff, LockKeyhole, Mail, Phone, ShieldCheck, Stethoscope, UserRound, UserRoundCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [mobile, setMobile] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleRegister = async (e) => {
    e.preventDefault();
    setMessage('');

    if (password.length < 8 || !/[A-Z]/.test(password) || !/[a-z]/.test(password) || !/\d/.test(password) || !/[^A-Za-z0-9]/.test(password)) {
      setMessage('Password must meet all listed requirements.');
      return;
    }

    if (!supabase) {
      setMessage('Supabase is not configured. Add your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY variables.');
      return;
    }

    setLoading(true);

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: name,
          mobile
        },
        emailRedirectTo:
          window.location.origin
      }
    });

    setLoading(false);

    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage(
      data.user?.identities?.length === 0
        ? 'This email may already be registered.'
        : 'Registration successful! Please check your email for verification.'
    );
  };

  const passwordRules = [
    ['At least 8 characters', password.length >= 8],
    ['One uppercase letter', /[A-Z]/.test(password)],
    ['One lowercase letter', /[a-z]/.test(password)],
    ['One number', /\d/.test(password)],
    ['One special character', /[^A-Za-z0-9]/.test(password)],
  ];

  return (
    <main className="auth-page">
      <header className="auth-header">
        <Link className="auth-brand" href="/" aria-label="Jeevan Dev home">
          <span className="auth-brand-mark">✚</span>
          <span>Jeevan <b>Dev</b></span>
        </Link>
        <Link className="auth-menu" href="/" aria-label="Open menu">☰</Link>
      </header>

      <section className="auth-shell">
        <div className="auth-showcase">
          <div className="auth-showcase-copy">
            <p className="auth-kicker">Better Care</p>
            <h2>For a Healthier Tomorrow</h2>
            <p>Book appointments, consult doctors, manage reports and take control of your health — all in one place.</p>
          </div>
          <div className="auth-benefits">
            <span><i><CalendarDays /></i>Book Appointments</span>
            <span><i><Stethoscope /></i>Consult Verified Doctors</span>
            <span><i><ShieldCheck /></i>View Reports</span>
            <span><i><UserRoundCheck /></i>Manage Your Health</span>
          </div>
        </div>

        <div className="auth-panel">
          <form onSubmit={handleRegister} className="auth-form register-form">
            <label className="auth-field">
              <UserRound />
              <input suppressHydrationWarning type="text" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} required />
            </label>

            <label className="auth-field">
              <Phone />
              <input suppressHydrationWarning type="tel" placeholder="Mobile Number" value={mobile} onChange={(e) => setMobile(e.target.value)} />
            </label>

            <label className="auth-field">
              <Mail />
              <input suppressHydrationWarning type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>

            <label className="auth-field">
              <LockKeyhole />
              <input suppressHydrationWarning type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} minLength={8} required />
              <button suppressHydrationWarning className="auth-eye" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </label>

            <div className="password-rules">
              <b>Password must contain</b>
              <div>
                {passwordRules.map(([label, valid]) => <span className={valid ? 'valid' : ''} key={label}>✓ {label}</span>)}
              </div>
            </div>

            <button suppressHydrationWarning className="auth-submit" type="submit" disabled={loading}>{loading ? 'Creating Account...' : 'Create Account'}</button>
            {message && <p className="auth-message" role="status">{message}</p>}
            <p className="auth-switch">Already have an account? <Link href="/login">Log In</Link></p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Register;
