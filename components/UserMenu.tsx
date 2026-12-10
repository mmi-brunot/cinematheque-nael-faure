import Link from 'next/link';
import { getSession } from '@/lib/session';
import { SignOutButton } from '@/components/SignOutButton';

export async function UserMenu() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="flex gap-4">
        <Link href="/connexion">Se connecter</Link>
        <Link href="/inscription">S'inscrire</Link>
      </div>
    );
  }

  return (
    <p>
      Bonjour {session.user.name} <SignOutButton />
    </p>
  );
}