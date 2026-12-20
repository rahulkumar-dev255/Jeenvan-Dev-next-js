
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { CalendarDays, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, Stethoscope, UserRoundCheck } from 'lucide-react';
import { supabase } from '../lib/supabase';

function Login() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleForgotPassword = async () => {
    if (!email) {
      setMessage('Enter your email address first.');
      return;
    }

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/login`,
    });

    setMessage(error ? error.message : 'Password reset email sent. Check your inbox.');
  };

  const handleGoogleLogin = async () => {
    if (!supabase) {
      setMessage('Supabase is not configured.');
      return;
    }

    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });

    if (error) setMessage(error.message);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage('');
    if (!supabase) {
      setMessage('Supabase is not configured. Add your NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY variables.');
      return;
    }

    setLoading(true);

    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        setMessage(error.message);
        return;
      }

      if (data.session) {
        router.replace('/dashboard');
        router.refresh();
      } else {
        setMessage('Login succeeded, but no session was created. Please verify your email and try again.');
      }
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'Unable to log in. Please try again.');
    } finally {
      setLoading(false);
    }
  };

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
          <form onSubmit={handleLogin} className="auth-form">
            <div className="auth-title">
              <h1>Welcome Back!</h1>
              <p>Enter your credentials to access your account</p>
            </div>

            <label className="auth-field">
              <Mail />
              <input suppressHydrationWarning type="email" placeholder="Email Address" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </label>

            <label className="auth-field">
              <LockKeyhole />
              <input suppressHydrationWarning type={showPassword ? 'text' : 'password'} placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              <button suppressHydrationWarning className="auth-eye" type="button" onClick={() => setShowPassword((visible) => !visible)} aria-label={showPassword ? 'Hide password' : 'Show password'}>
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </label>

            <button className="auth-forgot auth-forgot-button" type="button" onClick={handleForgotPassword}>Forgot Password?</button>
            <button suppressHydrationWarning className="auth-submit" type="submit" disabled={loading}>{loading ? 'Logging in...' : 'Log In'}</button>

            <div className="auth-divider"><span>or</span></div>
            <button suppressHydrationWarning className="auth-google" type="button" onClick={handleGoogleLogin}><b>G</b>Continue with Google</button>

            {message && <p className="auth-message" role="status">{message}</p>}
            <p className="auth-switch">Don't have an account? <Link href="/register">Register</Link></p>
          </form>
        </div>
      </section>
    </main>
  );
}

export default Login;
