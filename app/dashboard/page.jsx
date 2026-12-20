'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { CalendarDays, FileText, HeartPulse, Stethoscope, UserRound } from 'lucide-react';
import { supabase } from '../../src/lib/supabase';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    if (!supabase) {
      setChecking(false);
      router.replace('/login');
      return;
    }

    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace('/login');
        return;
      }

      setUser(data.session.user);
      setChecking(false);
    });
  }, [router]);

  const handleLogout = async () => {
    await supabase?.auth.signOut();
    router.replace('/login');
  };

  if (checking) {
    return <main className="dashboard-page"><p className="dashboard-loading">Loading your account...</p></main>;
  }

  const name = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Patient';
  const mobile = user?.user_metadata?.mobile;

  return (
    <main className="dashboard-page">
      <header className="dashboard-header">
        <Link className="auth-brand" href="/"><span className="auth-brand-mark">✚</span><span>Jeevan <b>Dev</b></span></Link>
        <button type="button" className="dashboard-logout" onClick={handleLogout}>Log Out</button>
      </header>

      <section className="dashboard-content">
        <div className="dashboard-welcome">
          <div>
            <p>WELCOME BACK</p>
            <h1>{name}</h1>
          </div>
          <span><UserRound /> {mobile || user?.email || 'Patient Account'}</span>
        </div>

        <div className="dashboard-grid">
          <Link className="dashboard-card" href="/#ecosystem"><i><Stethoscope /></i><div><h2>Find a Doctor</h2><p>Discover and book verified specialists.</p></div></Link>
          <Link className="dashboard-card" href="/#features"><i><CalendarDays /></i><div><h2>Appointments</h2><p>View and manage your bookings.</p></div></Link>
          <Link className="dashboard-card" href="/#features"><i><FileText /></i><div><h2>Medical Reports</h2><p>Access prescriptions and lab reports.</p></div></Link>
          <Link className="dashboard-card" href="/#about"><i><HeartPulse /></i><div><h2>Health Profile</h2><p>Review your healthcare journey.</p></div></Link>
        </div>
      </section>
    </main>
  );
}
