import Link from 'next/link';
import { SignUpForm } from '@/components/SignUpForm';

export default function InscriptionPage() {
  return (
    <>
      <h1>Inscription</h1>
      <SignUpForm />
      <p>Déjà un compte ? <Link href="/connexion">Se connecter</Link></p>
    </>
  );
}