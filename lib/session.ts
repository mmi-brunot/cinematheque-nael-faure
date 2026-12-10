import 'server-only';
import { headers } from 'next/headers';
import { notFound, redirect } from 'next/navigation';
import { auth } from '@/lib/auth';

// null si personne n'est connecté ; sinon { user, session }
export async function getSession() {
  return auth.api.getSession({ headers: await headers() });
}

// dans chaque Server Action d'administration, en première ligne
export async function requireAdmin() {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    throw new Error('Accès refusé');
  }
  return session;
}

// dans chaque page d'administration, AVANT de lire les données
export async function requireAdminPage() {
  const session = await getSession();
  if (!session) redirect('/connexion');
  if (session.user.role !== 'ADMIN') notFound();
  return session;
}