import { useEffect, useState } from 'react';
import { LogOut, Lock, ShieldCheck, UserRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

function Dashboard() {
  const { user, logout } = useAuth();
  const [protectedData, setProtectedData] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProtectedData = async () => {
      try {
        const { data } = await api.get('/protected');
        setProtectedData(data.message);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load protected data.');
      }
    };

    fetchProtectedData();
  }, []);

  return (
    <main className="dashboard-page">
      <nav className="topbar">
        <div className="brand compact">
          <span className="brand-mark">
            <ShieldCheck size={20} />
          </span>
          <span>MERN Auth</span>
        </div>
        <button className="ghost-button" type="button" onClick={logout}>
          <LogOut size={17} />
          Logout
        </button>
      </nav>

      <section className="dashboard-shell">
        <div className="welcome">
          <span className="status-pill">
            <Lock size={15} />
            Protected route
          </span>
          <h1>Hello, {user?.name}</h1>
          <p>Your JWT is active, your session is stored in React state, and this page is guarded on the frontend.</p>
        </div>

        <div className="dashboard-grid">
          <article className="info-card">
            <UserRound size={22} />
            <h2>Account</h2>
            <dl>
              <div>
                <dt>Name</dt>
                <dd>{user?.name}</dd>
              </div>
              <div>
                <dt>Email</dt>
                <dd>{user?.email}</dd>
              </div>
            </dl>
          </article>

          <article className="info-card">
            <Lock size={22} />
            <h2>Backend Check</h2>
            {error ? <p className="inline-error">{error}</p> : <p>{protectedData || 'Loading protected data...'}</p>}
          </article>
        </div>
      </section>
    </main>
  );
}

export default Dashboard;
