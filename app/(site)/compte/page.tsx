import { redirect } from 'next/navigation';
import { Suspense } from 'react';
import { getSession } from '@/lib/session';

export default function ComptePage() {
  return (
    <Suspense fallback={<p>Chargement…</p>}>
      <Compte />
    </Suspense>
  );
}

async function Compte() {
  const session = await getSession();
  if (!session) redirect('/connexion'); // niveau 2
  return <h1>Mes avis, {session.user.name}</h1>;
}