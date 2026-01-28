
import { useState, useEffect, useCallback } from 'react';
/* Fix: Changed react-router-dom to react-router for compatibility with newer environments */
import { HashRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router';
import { supabase } from './lib/supabaseClient';
import Layout from './components/Layout';
import Home from './pages/Home';
import Clients from './pages/Clients';
import ClientDetail from './pages/ClientDetail';
import NewSession from './pages/NewSession';
import SessionRun from './pages/SessionRun';
import Reports from './pages/Reports';
import ProfilePage from './pages/Profile';
import AdminDashboard from './pages/Admin';
import Welcome from './pages/Welcome';
import Wizard from './pages/Wizard';
import IntroLanguage from './pages/IntroLanguage';
import IntroSlides from './pages/IntroSlides';
import ClientHome from './pages/ClientHome';
import ClientReports from './pages/ClientReports';
import ClientResources from './pages/ClientResources';
import ClientStore from './pages/ClientStore';
import Rejected from './pages/Rejected';
import { UserProfile } from './types';
import { LOGO_URL } from './constants';
import { Activity, ShieldAlert, ShieldCheck, User as UserIcon } from 'lucide-react';

const RouteDebug = ({ profile, session }: { profile: UserProfile | null, session: any }) => {
  const location = useLocation();
  const [count, setCount] = useState(0);
  const isDebug = new URLSearchParams(window.location.search).get('debug') === '1';

  useEffect(() => {
    setCount(c => c + 1);
  }, [location.pathname, location.hash]);

  if (!isDebug) return null;

  const getGuardState = () => {
    if (!session) return { label: "NO SESSION", icon: <ShieldAlert className="w-3 h-3 text-red-400" /> };
    if (!profile) return { label: "PROFILE LOADING", icon: <Activity className="w-3 h-3 text-eloGold animate-pulse" /> };
    if (profile.is_admin) return { label: "ADMIN", icon: <ShieldCheck className="w-3 h-3 text-eloGreen" /> };
    if (profile.is_client) return { label: "CLIENT", icon: <UserIcon className="w-3 h-3 text-eloBlue" /> };
    if (!profile.profile_completed) return { label: "WIZARD REQUIRED", icon: <Activity className="w-3 h-3 text-eloGold" /> };
    if (profile.status === 'rejected') return { label: "REJECTED", icon: <ShieldAlert className="w-3 h-3 text-red-500" /> };
    if (profile.status === 'pending') return { label: "PENDING THERAPIST", icon: <ShieldCheck className="w-3 h-3 text-amber-500 opacity-50" /> };
    return { label: "APPROVED THERAPIST", icon: <ShieldCheck className="w-3 h-3 text-eloGreen" /> };
  };

  const guard = getGuardState();

  return (
    <div className="fixed top-4 right-4 z-[9999] bg-slate-900/95 text-[10px] p-4 rounded-2xl border border-slate-700 text-slate-300 font-mono shadow-2xl backdrop-blur-xl w-64 pointer-events-none">
      <div className="flex items-center gap-2 mb-3 text-eloGold border-b border-slate-800 pb-2">
        <Activity className="w-4 h-4" />
        <span className="font-bold uppercase tracking-widest text-[11px]">Route Debugger</span>
      </div>
      <div className="space-y-1.5">
        <div className="flex justify-between"><span className="text-slate-500 uppercase">Path</span> <span className="text-white font-bold">{location.pathname}</span></div>
        <div className="flex justify-between"><span className="text-slate-500 uppercase">Hash</span> <span className="text-white">{location.hash || '--'}</span></div>
        <div className="flex justify-between"><span className="text-slate-500 uppercase">Changes</span> <span className="text-white">{count}</span></div>
        <div className="flex justify-between pt-2 border-t border-slate-800">
          <span className="text-slate-500 uppercase">Guard</span>
          <span className="flex items-center gap-1.5 font-bold text-white">
            {guard.icon} {guard.label}
          </span>
        </div>
        <div className="flex justify-between"><span className="text-slate-500 uppercase">UID</span> <span className="text-slate-400">{session?.user?.id?.substring(0, 12)}...</span></div>
      </div>
    </div>
  );
};

const AppContent = ({ introDone, setIntroDone, session, profile, fetchProfile, setProfile }: any) => {
  const location = useLocation();

  if (!introDone) {
    return (
      <Routes>
        <Route path="/intro" element={<IntroLanguage onNext={() => {}} />} />
        <Route path="/intro/slides" element={<IntroSlides onComplete={() => {
          localStorage.setItem('elo_intro_done', '1');
          setIntroDone(true);
        }} />} />
        <Route path="*" element={<Navigate to="/intro" replace />} />
      </Routes>
    );
  }

  if (!session) {
    return (
      <Routes>
        <Route path="/welcome" element={<Welcome onLogin={() => {}} />} />
        <Route path="*" element={<Navigate to="/welcome" replace />} />
      </Routes>
    );
  }

  if (!profile) return null;

  if (profile.is_admin) {
    return (
      <Routes>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    );
  }

  if (profile.is_client) {
    return (
      <Layout profile={profile}>
        <Routes>
          <Route path="/client" element={<ClientHome profile={profile} />} />
          <Route path="/reports" element={<ClientReports clientProfile={profile} />} />
          <Route path="/resources" element={<ClientResources />} />
          <Route path="/store" element={<ClientStore />} />
          <Route path="/profile" element={<ProfilePage profile={profile} onUpdate={setProfile} />} />
          <Route path="*" element={<Navigate to="/client" replace />} />
        </Routes>
      </Layout>
    );
  }

  if (!profile.profile_completed) {
    return (
      <Routes>
        <Route path="/wizard" element={<Wizard onComplete={() => fetchProfile(session.user.id)} />} />
        <Route path="*" element={<Navigate to="/wizard" replace />} />
      </Routes>
    );
  }

  if (profile.status === 'rejected') {
    return (
      <Routes>
        <Route path="/rejected" element={<Rejected />} />
        <Route path="*" element={<Navigate to="/rejected" replace />} />
      </Routes>
    );
  }

  // Therapist Experience
  return (
    <Layout profile={profile}>
      <Routes>
        <Route path="/" element={<Home therapistId={profile.id} />} />
        <Route path="/clients" element={<Clients />} />
        <Route path="/client/:id" element={<ClientDetail />} />
        <Route path="/session/new" element={profile.status !== 'approved' ? <Navigate to="/" replace /> : <NewSession therapistId={profile.id} />} />
        <Route path="/session/run" element={<SessionRun />} />
        <Route path="/reports" element={<Reports therapistId={profile.id} />} />
        <Route path="/profile" element={<ProfilePage profile={profile} onUpdate={setProfile} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

const App = () => {
  const [session, setSession] = useState<any>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [booting, setBooting] = useState(true);
  const [introDone, setIntroDone] = useState<boolean>(localStorage.getItem('elo_intro_done') === '1');

  const fetchProfile = useCallback(async (userId: string) => {
    try {
      let { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (!data && !error) {
        await supabase.rpc('create_profile_from_auth_user');
        const { data: retryData } = await supabase.from('profiles').select('*').eq('id', userId).single();
        data = retryData;
      }
      setProfile(data);
    } catch (err) {
      console.error('Profile bootstrap error:', err);
    }
  }, []);

  useEffect(() => {
    const init = async () => {
      const { data: { session: initialSession } } = await supabase.auth.getSession();
      setSession(initialSession);
      if (initialSession) await fetchProfile(initialSession.user.id);
      setBooting(false);
    };

    init();

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, newSession) => {
      setSession(newSession);
      if (newSession) await fetchProfile(newSession.user.id);
      else setProfile(null);
    });

    return () => subscription.unsubscribe();
  }, [fetchProfile]);

  if (booting) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-eloWhite">
        <div className="w-16 h-16 mb-4 relative">
          <img src={LOGO_URL} alt="ELO Logo" className="w-full h-full object-contain animate-pulse" />
        </div>
        <div className="w-8 h-1 border-2 border-eloGold border-t-transparent rounded-full animate-spin"></div>
        <p className="mt-4 title-font text-eloBlue tracking-[0.4em] opacity-50 uppercase text-[10px] font-bold">Resonating...</p>
      </div>
    );
  }

  return (
    <Router>
      <RouteDebug profile={profile} session={session} />
      <AppContent 
        introDone={introDone} 
        setIntroDone={setIntroDone} 
        session={session} 
        profile={profile} 
        fetchProfile={fetchProfile}
        setProfile={setProfile}
      />
    </Router>
  );
};

export default App;
