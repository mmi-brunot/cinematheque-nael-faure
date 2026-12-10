'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { authClient } from '@/lib/auth-client';

export function SignUpForm() {
  const router = useRouter();
  const [error, setError] = useState('');

  async function onSubmit(formData: FormData) {
    const { error } = await authClient.signUp.email({
      name: String(formData.get('name')),
      email: String(formData.get('email')),
      password: String(formData.get('password')),
    });
    if (error) return setError(error.message ?? 'Inscription impossible');
    router.push('/films');
    router.refresh();
  }

  return (
    <form action={onSubmit}>
      <input name="name" placeholder="Nom" required />
      <input name="email" type="email" placeholder="Email" required />
      <input name="password" type="password" placeholder="Mot de passe (8 caractères min.)" required minLength={8} />
      {error && <p role="alert">{error}</p>}
      <button>S'inscrire</button>
    </form>
  );
}