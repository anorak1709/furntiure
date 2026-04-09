import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const { login, register, logout, user } = useAuth();
  const navigate = useNavigate();

  if (user) {
    return (
      <div className="max-w-md mx-auto px-6 py-20 text-center">
        <div className="w-16 h-16 bg-taupe text-white rounded-full flex items-center justify-center text-2xl font-display mx-auto mb-6">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h1 className="font-display text-3xl font-light text-charcoal mb-2">Welcome, {user.name}</h1>
        <p className="text-muted text-sm mb-8">{user.email}</p>
        <button
          onClick={logout}
          className="text-sm uppercase tracking-wider text-muted hover:text-charcoal transition-colors cursor-pointer bg-transparent border-none"
        >
          Sign Out
        </button>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isRegister) {
      register(name, email, password);
    } else {
      login(email, password);
    }
    navigate('/');
  };

  return (
    <div className="min-h-[70vh] flex items-center justify-center px-6 py-12">
      <div className="w-full max-w-md">
        <div className="text-center mb-10">
          <h1 className="font-display text-4xl font-light text-charcoal mb-2">
            {isRegister ? 'Create Account' : 'Welcome Back'}
          </h1>
          <p className="text-sm text-muted">
            {isRegister ? 'Join MAISON for a curated shopping experience.' : 'Sign in to your MAISON account.'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {isRegister && (
            <div>
              <label className="block text-xs uppercase tracking-wider text-muted mb-2">Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                required
                className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent"
                placeholder="Your full name"
              />
            </div>
          )}

          <div>
            <label className="block text-xs uppercase tracking-wider text-muted mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent"
              placeholder="you@example.com"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-muted mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 border border-border text-charcoal text-sm focus:outline-none focus:border-taupe transition-colors bg-transparent"
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-charcoal text-white py-3.5 text-sm uppercase tracking-widest font-medium hover:bg-taupe transition-colors cursor-pointer border-none"
          >
            {isRegister ? 'Create Account' : 'Sign In'}
          </button>
        </form>

        <div className="text-center mt-8">
          <button
            onClick={() => setIsRegister(!isRegister)}
            className="text-sm text-muted hover:text-taupe transition-colors cursor-pointer bg-transparent border-none"
          >
            {isRegister ? 'Already have an account? Sign in' : "Don't have an account? Create one"}
          </button>
        </div>
      </div>
    </div>
  );
}
