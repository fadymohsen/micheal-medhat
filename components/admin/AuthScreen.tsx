'use client';

import { FormEvent, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import type { AdminUser } from '@/lib/auth';

interface AuthScreenProps {
  initialized: boolean;
  onAuthenticated: (user: AdminUser) => void;
}

export default function AuthScreen({ initialized, onAuthenticated }: AuthScreenProps) {
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');

    if (!initialized && password !== confirm) {
      setError('Passwords do not match.');
      return;
    }

    setLoading(true);
    try {
      const endpoint = initialized ? '/api/admin/auth/login' : '/api/admin/auth/setup';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Authentication failed.');
        return;
      }
      onAuthenticated(data.user);
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="adm-auth-wrap">
      <div className="adm-auth-card">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <span className="adm-brand-title">
            MICHAEL<span>.</span>MEDHAT
          </span>
          <span className="adm-badge">
            {initialized ? 'ADMIN' : 'FIRST-TIME SETUP'}
          </span>
        </div>

        <h1>{initialized ? 'Sign in' : 'Set Admin Password'}</h1>
        <p style={{ color: 'var(--muted)', fontSize: '0.86rem', marginBottom: 22 }}>
          {initialized
            ? 'Enter your password to manage website content, projects, and photos.'
            : 'Choose a strong password for your private admin panel. Once set, setup is permanently locked.'}
        </p>

        {error && <div className="adm-error">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="adm-field">
            <label>Password</label>
            <input
              className="adm-input"
              type="password"
              required
              autoFocus
              autoComplete={initialized ? 'current-password' : 'new-password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={initialized ? 'Enter admin password' : 'Min 10 chars, letters + numbers'}
            />
          </div>

          {!initialized && (
            <div className="adm-field">
              <label>Confirm Password</label>
              <input
                className="adm-input"
                type="password"
                required
                autoComplete="new-password"
                value={confirm}
                onChange={(e) => setConfirm(e.target.value)}
                placeholder="Repeat password"
              />
            </div>
          )}

          <button
            type="submit"
            className="adm-btn"
            disabled={loading}
            style={{ width: '100%', marginTop: 8, padding: '12px 16px' }}
          >
            {initialized ? <Lock size={15} /> : <ShieldCheck size={15} />}
            {loading
              ? 'Verifying…'
              : initialized
                ? 'Sign In'
                : 'Set Password & Enter'}
          </button>
        </form>

        <div style={{ marginTop: 22, paddingTop: 16, borderTop: '1px solid var(--line)' }}>
          <Link
            href="/"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: '0.8rem',
              color: 'var(--muted)',
              textDecoration: 'none',
            }}
          >
            <ArrowLeft size={14} />
            Back to website
          </Link>
        </div>
      </div>
    </div>
  );
}
