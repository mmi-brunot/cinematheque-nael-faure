import { toNextJsHandler } from 'better-auth/next-js';
import { auth } from '@/lib/auth';

// toutes les URL /api/auth/* (inscription, connexion, session…) passent ici
export const { GET, POST } = toNextJsHandler(auth);