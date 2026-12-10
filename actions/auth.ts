'use server';

import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

type AuthState = { error?: string; success?: boolean; message?: string };

export async function signIn(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();
  const email = (formData.get('email') as string)?.trim();
  const password = (formData.get('password') as string) ?? '';

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return { error: error.message, success: false };
  }

  revalidatePath('/', 'layout');
  return { success: true };
}

export async function signUp(
  _prevState: AuthState,
  formData: FormData
): Promise<AuthState> {
  const supabase = await createClient();
  const email = (formData.get('email') as string)?.trim();
  const password = (formData.get('password') as string) ?? '';

  if (!email || !password) {
    return { error: 'Email dan password wajib diisi.', success: false };
  }
  if (password.length < 6) {
    return { error: 'Password minimal 6 karakter.', success: false };
  }

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });

  if (error) {
    return { error: error.message, success: false };
  }

  // Jika konfirmasi email dimatikan, session langsung tersedia.
  if (data.session) {
    revalidatePath('/', 'layout');
    return { success: true };
  }

  return {
    success: false,
    message: 'Akun berhasil dibuat. Silakan cek email untuk konfirmasi, lalu masuk.',
  };
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut({ scope: 'global' });
}
