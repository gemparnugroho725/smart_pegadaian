
import React, { useState } from 'react';
import { useAuth, defaultAccounts } from '../components/AuthContext';
import { useWeb3 } from '../contexts/Web3Context';
import logoPegadaian from '../assets/logo_pegadaian.png';

const LoginPage = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const { connectWallet: web3Connect, account, balance } = useWeb3();

  // Web3 wallet connect handler
  const connectWallet = async () => {
    const result = await web3Connect();
    if (!result.success) {
      setError(result.error);
    } else {
      setError('');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (login(username, password)) {
      onLogin && onLogin();
    } else {
      setError('Username atau password salah');
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #ffffff 60%, #1fa463 100%)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 24 }}>
        <img src={logoPegadaian} alt="Pegadaian" style={{ width: 120, marginBottom: 12 }} />
        <h1 style={{ color: '#1fa463', fontWeight: 800, fontSize: 28, margin: 0, letterSpacing: 1 }}>Pegadaian</h1>
        <span style={{ color: '#1fa463', fontWeight: 500, fontSize: 16, marginBottom: 8 }}>Sistem Gadai Emas Digital</span>
      </div>
      <form onSubmit={handleSubmit} style={{ background: '#fff', padding: 32, borderRadius: 16, minWidth: 320, boxShadow: '0 4px 24px rgba(31,164,99,0.10)', marginTop: 0, border: '1.5px solid #1fa463', maxWidth: 350 }}>
        <h2 style={{ marginBottom: 24, color: '#1fa463', textAlign: 'center', fontWeight: 700 }}>Login</h2>
        <div style={{ marginBottom: 16 }}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={e => setUsername(e.target.value)}
            style={{ width: '100%', padding: 12, borderRadius: 8, border: '1.5px solid #1fa463', marginBottom: 8, background: '#f6fff9' }}
            autoFocus
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            style={{ width: '100%', padding: 12, borderRadius: 8, border: '1.5px solid #1fa463', background: '#f6fff9' }}
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: 12, fontWeight: 700, background: '#1fa463', color: '#fff', border: 'none', borderRadius: 8, marginBottom: 8, fontSize: 16, letterSpacing: 1 }}>Login</button>
        <button type="button" onClick={connectWallet} style={{ width: '100%', marginTop: 4, padding: 12, fontWeight: 700, background: '#fff', color: '#1fa463', border: '1.5px solid #1fa463', borderRadius: 8, cursor: 'pointer', fontSize: 16, letterSpacing: 1 }}>
          {account ? 'Wallet Connected' : 'Connect Wallet'}
        </button>
        {account && (
          <div style={{ marginTop: 12, textAlign: 'center' }}>
            <div style={{ color: '#1fa463', wordBreak: 'break-all', fontSize: 13 }}>Wallet: {account.slice(0, 6)}...{account.slice(-4)}</div>
            <div style={{ color: '#1fa463', fontWeight: 700, fontSize: 14, marginTop: 4 }}>Balance: {parseFloat(balance).toFixed(4)} ETH</div>
          </div>
        )}
        {error && <div style={{ color: '#e53935', marginTop: 12, textAlign: 'center' }}>{error}</div>}
      </form>
    </div>
  );
};

export default LoginPage;
