import React from 'react';
const headerStyle: React.CSSProperties = {
  textAlign: 'center',
  marginBottom: '2rem'
};
// components/AuthPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/useUser';
import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  sendPasswordResetEmail
} from 'firebase/auth';
import { auth } from '../config/firebase';
import { User, Mail, Lock, LogIn, UserPlus, AlertCircle } from 'lucide-react';

const containerStyle: React.CSSProperties = {
  minHeight: '100vh',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
};

const cardStyle: React.CSSProperties = {
  background: 'white',
  padding: '3rem',
  borderRadius: '16px',
  boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
  width: '100%',
  maxWidth: '400px'
};

const titleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontWeight: '700',
  color: '#1E293B',
  marginBottom: '0.5rem',
  textAlign: 'center'
};

const subtitleStyle: React.CSSProperties = {
  color: '#64748B',
  textAlign: 'center',
  marginBottom: '2rem'
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  marginBottom: '0.5rem',
  color: '#475569',
  fontSize: '0.875rem',
  fontWeight: '500'
};

const inputStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem 1rem 0.75rem 3rem',
  border: '1px solid #E2E8F0',
  borderRadius: '8px',
  fontSize: '1rem',
  outline: 'none',
  transition: 'all 0.3s'
};

const iconStyle: React.CSSProperties = {
  position: 'absolute',
  left: '1rem',
  top: '50%',
  transform: 'translateY(-50%)',
  width: '20px',
  height: '20px',
  color: '#94A3B8'
};

const submitButtonStyle = (loading: boolean): React.CSSProperties => ({
  width: '100%',
  padding: '0.75rem',
  background: loading ? '#94A3B8' : 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
  color: 'white',
  border: 'none',
  borderRadius: '8px',
  fontSize: '1rem',
  fontWeight: '600',
  cursor: loading ? 'not-allowed' : 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.5rem',
  marginBottom: '1rem'
});

const googleButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  background: 'white',
  color: '#1E293B',
  border: '1px solid #E2E8F0',
  borderRadius: '8px',
  fontSize: '1rem',
  fontWeight: '500',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: '0.75rem'
};

const backButtonStyle: React.CSSProperties = {
  width: '100%',
  padding: '0.75rem',
  background: 'transparent',
  color: '#64748B',
  border: '1px solid #E2E8F0',
  borderRadius: '8px',
  fontSize: '1rem',
  cursor: 'pointer'
};

const avatarStyle: React.CSSProperties = {
  width: '80px',
  height: '80px',
  background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
  borderRadius: '50%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 1rem'
};

const dividerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  margin: '1.5rem 0',
  gap: '1rem'
};

const dividerLine: React.CSSProperties = {
  flex: 1,
  height: '1px',
  background: '#E2E8F0'
};

const dividerText: React.CSSProperties = {
  color: '#94A3B8',
  fontSize: '0.875rem'
};

const linkButtonStyle: React.CSSProperties = {
  background: 'transparent',
  border: 'none',
  color: '#3B82F6',
  fontSize: '0.875rem',
  fontWeight: '600',
  cursor: 'pointer',
  textDecoration: 'underline'
};

const toggleStyle: React.CSSProperties = {
  textAlign: 'center',
  marginTop: '1.5rem',
  color: '#64748B',
  fontSize: '0.875rem'
};

const iconSize: React.CSSProperties = { width: '20px', height: '20px' };

// Reusable error display component
const ErrorMessage = ({ error }: { error: string }) => (
  <div style={{
    background: '#FEE2E2',
    border: '1px solid #FCA5A5',
    borderRadius: '8px',
    padding: '0.75rem',
    marginBottom: '1rem',
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem'
  }}>
    <AlertCircle style={{ width: '16px', height: '16px', color: '#DC2626' }} />
    <span style={{ color: '#DC2626', fontSize: '0.875rem' }}>{error}</span>
  </div>
);

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showResetPassword, setShowResetPassword] = useState(false);

  const { setUser } = useUser();
  const navigate = useNavigate();
  const googleProvider = new GoogleAuthProvider();

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (!isLogin && password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    setLoading(true);

    try {
      let userCredential;

      if (isLogin) {
        userCredential = await signInWithEmailAndPassword(auth, email, password);
      } else {
        userCredential = await createUserWithEmailAndPassword(auth, email, password);
      }

      setUser({
        id: userCredential.user.uid,
        email: userCredential.user.email || '',
        displayName: userCredential.user.displayName || email.split('@')[0],
        photoURL: userCredential.user.photoURL || null
      });

      navigate('/dashboard');
    } catch (err: unknown) {
      console.error('Auth error:', err);
      if (typeof err === 'object' && err !== null && 'code' in err) {
        const errorCode = (err as { code: string }).code;
        switch (errorCode) {
          case 'auth/email-already-in-use':
            setError('This email is already registered');
            break;
          case 'auth/invalid-email':
            setError('Invalid email address');
            break;
          case 'auth/user-not-found':
            setError('No account found with this email');
            break;
          case 'auth/wrong-password':
            setError('Incorrect password');
            break;
          case 'auth/weak-password':
            setError('Password is too weak');
            break;
          default:
            setError('Authentication failed. Please try again.');
        }
      } else {
        setError('Authentication failed. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setError('');
    setLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);

      setUser({
        id: result.user.uid,
        email: result.user.email || '',
        displayName: result.user.displayName || 'User',
        photoURL: result.user.photoURL || null
      });

      navigate('/dashboard');
    } catch (err: unknown) {
      console.error('Google sign-in error:', err);
      setError('Google sign-in failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!email) {
      setError('Please enter your email address');
      return;
    }

    setLoading(true);

    try {
      await sendPasswordResetEmail(auth, email);
      setError('');
      alert('Password reset email sent! Check your inbox.');
      setShowResetPassword(false);
    } catch (err: unknown) {
      console.error('Password reset error:', err);
      setError('Failed to send reset email. Please check your email address.');
    } finally {
      setLoading(false);
    }
  };

  if (showResetPassword) {
    return (
      <div style={containerStyle}>
        <div style={cardStyle}>
          <h2 style={titleStyle}>Reset Password</h2>
          <p style={subtitleStyle}>Enter your email to receive a password reset link</p>

          {error && <ErrorMessage error={error} />}

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={iconStyle} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}
              />
            </div>
          </div>

          <button onClick={handlePasswordReset} disabled={loading} style={submitButtonStyle(loading)}>
            {loading ? 'Sending...' : 'Send Reset Email'}
          </button>

          <button
            onClick={() => { setShowResetPassword(false); setError(''); }}
            style={backButtonStyle}
          >
            Back to Login
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={containerStyle}>
      <div style={cardStyle}>
        <div style={headerStyle}>
          <div style={avatarStyle}>
            <User style={{ width: '40px', height: '40px', color: 'white' }} />
          </div>
          <h2 style={titleStyle}>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
          <p style={subtitleStyle}>{isLogin ? 'Login to continue your journey' : 'Start planning your perfect trip'}</p>
        </div>

        {error && <ErrorMessage error={error} />}

        <form onSubmit={handleEmailAuth}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={labelStyle}>Email Address</label>
            <div style={{ position: 'relative' }}>
              <Mail style={iconStyle} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}
              />
            </div>
          </div>

          <div style={{ marginBottom: '1rem' }}>
            <label style={labelStyle}>Password</label>
            <div style={{ position: 'relative' }}>
              <Lock style={iconStyle} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                style={inputStyle}
                onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}
              />
            </div>
          </div>

          {!isLogin && (
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={labelStyle}>Confirm Password</label>
              <div style={{ position: 'relative' }}>
                <Lock style={iconStyle} />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm your password"
                  required
                  style={inputStyle}
                  onFocus={(e) => { e.currentTarget.style.borderColor = '#3B82F6'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = '#E2E8F0'; }}
                />
              </div>
            </div>
          )}

          {isLogin && (
            <div style={{ textAlign: 'right', marginBottom: '1.5rem' }}>
              <button
                type="button"
                onClick={() => setShowResetPassword(true)}
                style={linkButtonStyle}
              >
                Forgot password?
              </button>
            </div>
          )}

          <button type="submit" disabled={loading} style={submitButtonStyle(loading)}>
            {isLogin ? <LogIn style={iconSize} /> : <UserPlus style={iconSize} />}
            {loading ? 'Loading...' : isLogin ? 'Login' : 'Create Account'}
          </button>
        </form>

        <div style={dividerStyle}>
          <div style={dividerLine} />
          <span style={dividerText}>OR</span>
          <div style={dividerLine} />
        </div>

        <button onClick={handleGoogleSignIn} disabled={loading} style={googleButtonStyle}>
          <svg width="20" height="20" viewBox="0 0 24 24"><path fill="#4285F4" d="..."/></svg>
          Continue with Google
        </button>

        <p style={toggleStyle}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => { setIsLogin(!isLogin); setError(''); setPassword(''); setConfirmPassword(''); }}
            style={linkButtonStyle}
          >
            {isLogin ? 'Sign up' : 'Log in'}
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthPage;