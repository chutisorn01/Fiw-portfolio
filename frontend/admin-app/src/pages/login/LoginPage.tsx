import { FormEvent, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { ArrowLeft, Eye, EyeOff, Lock } from 'lucide-react';
import { useAuth } from '@/features/auth/model/AuthContext';
import { env } from '@/shared/config/env';
import { FieldLabel, TextInput } from '@/shared/ui/Field';
import { FeedbackBanner, LoadingState } from '@/shared/ui/States';

export function LoginPage() {
  const { user, isLoading, login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-bg-secondary">
        <LoadingState label="กำลังตรวจสอบเซสชัน..." />
      </div>
    );
  }

  if (user) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      await login(email.trim(), password);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'เข้าสู่ระบบไม่สำเร็จ กรุณาลองใหม่',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg-secondary flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md rounded-2xl border border-border-subtle bg-bg-primary p-6 sm:p-8 shadow-sm space-y-6">
        <div className="text-center space-y-2">
          <div className="w-11 h-11 rounded-2xl bg-accent/10 text-accent flex items-center justify-center mx-auto">
            <Lock className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-semibold tracking-tight text-text-primary">
            Portfolio Admin
          </h1>
          <p className="text-sm text-text-secondary">
            เข้าสู่ระบบเพื่อจัดการเนื้อหาและผลงาน
          </p>
        </div>

        {error && <FeedbackBanner type="error" message={error} />}

        <form onSubmit={(e) => void handleSubmit(e)} className="space-y-4">
          <div>
            <FieldLabel label="อีเมล" required />
            <TextInput
              type="email"
              required
              autoComplete="email"
              placeholder="admin@portfolio.local"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div>
            <FieldLabel label="รหัสผ่าน" required />
            <div className="relative">
              <TextInput
                type={showPassword ? 'text' : 'password'}
                required
                autoComplete="current-password"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pr-11"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-text-secondary hover:text-text-primary"
                aria-label={showPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'}
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full py-2.5 px-4 rounded-xl bg-accent text-white text-sm font-medium hover:opacity-95 disabled:opacity-60 transition"
          >
            {submitting ? 'กำลังเข้าสู่ระบบ...' : 'เข้าสู่ระบบ'}
          </button>
        </form>

        <div className="pt-2 border-t border-border-subtle text-center">
          <a
            href={env.publicUrl}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-text-secondary hover:text-accent transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>กลับไปหน้าเว็บไซต์หลัก</span>
          </a>
        </div>
      </div>
    </main>
  );
}

