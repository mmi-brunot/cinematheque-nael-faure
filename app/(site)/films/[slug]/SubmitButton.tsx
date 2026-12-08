"use client";

import { useFormStatus } from "react-dom";

// Exo 2 : useFormStatus donne l'état du <form> PARENT. Il ne fonctionne que
// dans un composant placé à l'intérieur du formulaire, d'où ce composant.
export function SubmitButton() {
  const { pending } = useFormStatus(); // true pendant l'envoi

  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded border px-4 py-2 disabled:opacity-50"
    >
      {pending ? "Envoi…" : "Publier"}
    </button>
  );
}
