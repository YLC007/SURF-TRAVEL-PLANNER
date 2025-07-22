// components/SettingsPage.tsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useUser } from '../context/useUser';
import { signOut, updateProfile, updatePassword } from 'firebase/auth';
import { auth } from '../config/firebase';
import { 
  User, Settings, LogOut, Globe, Bell, Shield, 
  CreditCard, HelpCircle, ChevronRight, Save, Camera 
} from 'lucide-react';

const SettingsPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useUser();
  const [loading, setLoading] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [showPasswordChange, setShowPasswordChange] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  // Settings sections
  const settingsSections = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Profile Settings', action: 'profile' },
        { icon: Shield, label: 'Privacy & Security', action: 'security' },
        { icon: CreditCard, label: 'Payment Methods', action: 'payment' }
      ]
    },
    {
      title: 'Preferences',
      items: [
        { icon: Globe, label: 'Language & Region', action: 'language' },
        { icon: Bell, label: 'Notifications', action: 'notifications' }
      ]
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', action: 'help' }
      ]
    }
  ];

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setUser(null);
      navigate('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleUpdateProfile = async () => {
    if (!auth.currentUser) return;
    
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      await updateProfile(auth.currentUser, {
        displayName: displayName
      });
      
      setUser(prev => prev ? { ...prev, displayName } : null);
      setMessage('Profile updated successfully!');
    } catch (error) {
      console.error('Update profile error:', error);
      setError('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordChange = async () => {
    if (!auth.currentUser) return;
    
    if (newPassword !== confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    
    if (newPassword.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }
    
    setLoading(true);
    setError('');
    setMessage('');
    
    try {
      await updatePassword(auth.currentUser, newPassword);
      setMessage('Password updated successfully!');
      setNewPassword('');
      setConfirmPassword('');
      setShowPasswordChange(false);
    } catch (error: unknown) {
      console.error('Password update error:', error);
      if (typeof error === 'object' && error !== null && 'code' in error) {
        const errorCode = (error as { code: string }).code;
        if (errorCode === 'auth/requires-recent-login') {
          setError('Please log out and log in again before changing your password');
        } else {
          setError('Failed to update password');
        }
      } else {
        setError('Failed to update password');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#F8FAFC' }}>
      {/* Header */}
      <div style={{
        background: 'white',
        padding: '2rem',
        boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{
          maxWidth: '800px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <h1 style={{
            fontSize: '2rem',
            fontWeight: '700',
            color: '#1E293B',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Settings style={{ width: '28px', height: '28px' }} />
            Settings
          </h1>
          <button
            onClick={() => navigate('/dashboard')}
            style={{
              background: '#F1F5F9',
              color: '#64748B',
              padding: '0.5rem 1.5rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer'
            }}
          >
            Back to Dashboard
          </button>
        </div>
      </div>

      {/* Profile Section */}
      <div style={{
        maxWidth: '800px',
        margin: '2rem auto',
        padding: '0 2rem'
      }}>
        <div style={{
          background: 'white',
          borderRadius: '16px',
          padding: '2rem',
          marginBottom: '2rem',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
        }}>
          <h2 style={{
            fontSize: '1.25rem',
            fontWeight: '600',
            color: '#1E293B',
            marginBottom: '1.5rem'
          }}>
            Profile Information
          </h2>

          {/* Messages */}
          {message && (
            <div style={{
              background: '#D1FAE5',
              border: '1px solid #6EE7B7',
              borderRadius: '8px',
              padding: '0.75rem',
              marginBottom: '1rem',
              color: '#065F46'
            }}>
              {message}
            </div>
          )}
          
          {error && (
            <div style={{
              background: '#FEE2E2',
              border: '1px solid #FCA5A5',
              borderRadius: '8px',
              padding: '0.75rem',
              marginBottom: '1rem',
              color: '#DC2626'
            }}>
              {error}
            </div>
          )}

          {/* Profile Photo */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '2rem',
            marginBottom: '2rem'
          }}>
            <div style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              background: user?.photoURL ? `url(${user.photoURL})` : 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              {!user?.photoURL && <User style={{ width: '40px', height: '40px', color: 'white' }} />}
            </div>
            <button style={{
              background: '#F1F5F9',
              color: '#64748B',
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem'
            }}>
              <Camera style={{ width: '16px', height: '16px' }} />
              Change Photo
            </button>
          </div>

          {/* Form Fields */}
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#475569',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}>
              Display Name
            </label>
            <input
              type="text"
              value={displayName}
              onChange={(e) => setDisplayName(e.target.value)}
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '1rem',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{
              display: 'block',
              marginBottom: '0.5rem',
              color: '#475569',
              fontSize: '0.875rem',
              fontWeight: '500'
            }}>
              Email Address
            </label>
            <input
              type="email"
              value={user?.email || ''}
              disabled
              style={{
                width: '100%',
                padding: '0.75rem',
                border: '1px solid #E2E8F0',
                borderRadius: '8px',
                fontSize: '1rem',
                background: '#F8FAFC',
                color: '#94A3B8'
              }}
            />
          </div>

          <div style={{ display: 'flex', gap: '1rem' }}>
            <button
              onClick={handleUpdateProfile}
              disabled={loading}
              style={{
                background: 'linear-gradient(135deg, #3B82F6 0%, #8B5CF6 100%)',
                color: 'white',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                cursor: loading ? 'not-allowed' : 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontWeight: '500'
              }}
            >
              <Save style={{ width: '16px', height: '16px' }} />
              {loading ? 'Saving...' : 'Save Changes'}
            </button>

            <button
              onClick={() => setShowPasswordChange(!showPasswordChange)}
              style={{
                background: '#F1F5F9',
                color: '#64748B',
                padding: '0.75rem 1.5rem',
                borderRadius: '8px',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              Change Password
            </button>
          </div>

          {/* Password Change Section */}
          {showPasswordChange && (
            <div style={{
              marginTop: '2rem',
              paddingTop: '2rem',
              borderTop: '1px solid #E2E8F0'
            }}>
              <h3 style={{
                fontSize: '1.125rem',
                fontWeight: '600',
                color: '#1E293B',
                marginBottom: '1rem'
              }}>
                Change Password
              </h3>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#475569',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  New Password
                </label>
                <input
                  type="password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter new password"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                />
              </div>
              
              <div style={{ marginBottom: '1rem' }}>
                <label style={{
                  display: 'block',
                  marginBottom: '0.5rem',
                  color: '#475569',
                  fontSize: '0.875rem',
                  fontWeight: '500'
                }}>
                  Confirm Password
                </label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    border: '1px solid #E2E8F0',
                    borderRadius: '8px',
                    fontSize: '1rem',
                    outline: 'none'
                  }}
                />
              </div>
              
              <button
                onClick={handlePasswordChange}
                disabled={loading}
                style={{
                  background: '#10B981',
                  color: 'white',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  border: 'none',
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontWeight: '500'
                }}
              >
                {loading ? 'Updating...' : 'Update Password'}
              </button>
            </div>
          )}
        </div>

        {/* Settings Sections */}
        {settingsSections.map((section, index) => (
          <div
            key={index}
            style={{
              background: 'white',
              borderRadius: '16px',
              padding: '1.5rem',
              marginBottom: '1.5rem',
              boxShadow: '0 2px 10px rgba(0, 0, 0, 0.05)'
            }}
          >
            <h3 style={{
              fontSize: '1.125rem',
              fontWeight: '600',
              color: '#1E293B',
              marginBottom: '1rem'
            }}>
              {section.title}
            </h3>
            {section.items.map((item, itemIndex) => (
              <button
                key={itemIndex}
                style={{
                  width: '100%',
                  padding: '1rem',
                  background: 'transparent',
                  border: 'none',
                  borderBottom: itemIndex < section.items.length - 1 ? '1px solid #E2E8F0' : 'none',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  transition: 'background 0.2s'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = '#F8FAFC';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = 'transparent';
                }}
              >
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem'
                }}>
                  <item.icon style={{ width: '20px', height: '20px', color: '#64748B' }} />
                  <span style={{ color: '#1E293B', fontSize: '1rem' }}>{item.label}</span>
                </div>
                <ChevronRight style={{ width: '20px', height: '20px', color: '#94A3B8' }} />
              </button>
            ))}
          </div>
        ))}

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          style={{
            width: '100%',
            background: '#DC2626',
            color: 'white',
            padding: '1rem',
            borderRadius: '12px',
            border: 'none',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '0.5rem',
            fontWeight: '600',
            transition: 'background 0.3s'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = '#B91C1C';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = '#DC2626';
          }}
        >
          <LogOut style={{ width: '20px', height: '20px' }} />
          Log Out
        </button>
      </div>
    </div>
  );
};

export default SettingsPage;