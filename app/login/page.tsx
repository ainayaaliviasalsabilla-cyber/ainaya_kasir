'use client';

import { useActionState, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn, signUp } from '@/actions/auth';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

type AuthState = { error?: string; success?: boolean; message?: string };

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  const [loginState, loginAction, loginPending] = useActionState<AuthState, FormData>(signIn, {
    error: undefined,
    success: false,
  });
  const [signupState, signupAction, signupPending] = useActionState<AuthState, FormData>(signUp, {
    error: undefined,
    success: false,
  });

  const state = mode === 'login' ? loginState : signupState;
  const action = mode === 'login' ? loginAction : signupAction;
  const pending = mode === 'login' ? loginPending : signupPending;

  useEffect(() => {
    if (state?.success) {
      router.push('/kasir');
      router.refresh();
    }
  }, [state, router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md rounded-lg border bg-card p-6 shadow-sm">
        <h1 className="text-2xl font-bold">Ainaya Kasir</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          {mode === 'login'
            ? 'Masuk untuk melanjutkan ke halaman kasir.'
            : 'Buat akun baru untuk menggunakan Ainaya Kasir.'}
        </p>

        <div className="mt-4 rounded-md border bg-muted/40 p-3 text-sm">
          <p className="font-medium">Akun demo (bisa langsung dipakai):</p>
          <p className="mt-1">
            Email: <span className="font-mono">demo@kasir.test</span>
          </p>
          <p>
            Password: <span className="font-mono">Demo12345!</span>
          </p>
        </div>

        <form action={action} className="mt-6 space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="email@contoh.com"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              name="password"
              type="password"
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
              required
              placeholder="Masukkan password"
            />
          </div>

          {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
          {state?.message && <p className="text-sm text-green-700">{state.message}</p>}

          <Button type="submit" className="w-full" disabled={pending}>
            {pending
              ? mode === 'login'
                ? 'Masuk...'
                : 'Membuat akun...'
              : mode === 'login'
                ? 'Masuk'
                : 'Buat Akun'}
          </Button>
        </form>

        <div className="mt-4 text-center text-sm">
          {mode === 'login' ? (
            <p>
              Belum punya akun?{' '}
              <button
                type="button"
                className="font-medium text-primary underline underline-offset-4"
                onClick={() => setMode('signup')}
              >
                Buat akun
              </button>
            </p>
          ) : (
            <p>
              Sudah punya akun?{' '}
              <button
                type="button"
                className="font-medium text-primary underline underline-offset-4"
                onClick={() => setMode('login')}
              >
                Masuk
              </button>
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
