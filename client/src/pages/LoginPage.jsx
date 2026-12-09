import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { BrandLogo } from '../components/ui/BrandLogo';

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [apiError, setApiError] = useState('');

  const validate = () => {
    const nextErrors = {};
    if (!formData.email.trim()) nextErrors.email = 'Email is required';
    if (!formData.password) nextErrors.password = 'Password is required';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }));
    if (apiError) setApiError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    try {
      await login(formData);
      showToast('Welcome back to TaskFlow!', 'success');
      navigate('/dashboard', { replace: true });
    } catch (error) {
      const msg = error.response?.data?.message || 'Unable to sign in. Please try again.';
      setApiError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-slate-950 px-4 py-12 overflow-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none absolute -top-40 -left-40 h-96 w-96 rounded-full bg-indigo-600/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-violet-600/15 blur-3xl" />

      <div className="relative z-10 grid w-full max-w-5xl grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left brand showcase */}
        <div className="hidden lg:flex lg:col-span-6 flex-col space-y-6 pr-6">
          <BrandLogo size="lg" />

          <h1 className="text-4xl font-bold tracking-tight text-white leading-tight">
            Ship work faster with{' '}
            <span className="bg-gradient-to-r from-indigo-400 to-violet-400 bg-clip-text text-transparent">
              crystal-clear focus.
            </span>
          </h1>

          <p className="text-slate-400 text-base leading-relaxed">
            Organize priorities, track live status transitions, and keep every deliverable on schedule from one unified command center.
          </p>

          <div className="space-y-3 pt-2">
            {[
              'Instant status updates across To Do, In Progress, Review & Done',
              'Priority-driven filtering, search, and overdue tracking',
              'Secure JWT-authenticated workspace backed by MongoDB',
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-slate-300">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right login card */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl border border-slate-800/90 bg-slate-900/75 p-8 shadow-2xl shadow-black/50 backdrop-blur-xl">
            <div className="mb-6">
              <div className="lg:hidden mb-5">
                <BrandLogo size="sm" />
              </div>
              <h2 className="text-2xl font-bold text-white">Sign in to your account</h2>
              <p className="mt-1.5 text-sm text-slate-400">
                Enter your credentials to access your task dashboard.
              </p>
            </div>

            {apiError && (
              <div className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-300">
                {apiError}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@company.com"
                icon={Mail}
                value={formData.email}
                onChange={handleChange}
                error={errors.email}
                autoComplete="email"
              />

              <Input
                label="Password"
                name="password"
                type="password"
                placeholder="••••••••"
                icon={Lock}
                value={formData.password}
                onChange={handleChange}
                error={errors.password}
                autoComplete="current-password"
              />

              <Button
                type="submit"
                loading={submitting}
                size="lg"
                className="w-full mt-2"
              >
                Sign In
                <ArrowRight className="h-4 w-4" />
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-400">
              Don&apos;t have an account?{' '}
              <Link
                to="/register"
                className="font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
              >
                Create one free
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
