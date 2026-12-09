"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import type { FilmState } from "@/app/(admin)/admin/films/actions";
import type { FilmField } from "@/lib/schemas";

// S5, exo 3 : un seul formulaire pour la création et la modification.
// Il reçoit l'action (createFilm, ou updateFilm liée à l'id) et les valeurs
// de départ (vides pour un nouveau film).
type Props = {
  action: (prev: FilmState, formData: FormData) => Promise<FilmState>;
  initial?: Partial<Record<FilmField, string>>;
  submitLabel: string;
};

const FIELDS: {
  name: FilmField;
  label: string;
  type?: string;
  textarea?: boolean;
  hint?: string;
}[] = [
  { name: "title", label: "Titre" },
  { name: "slug", label: "Slug (URL)", hint: "ex. la-haine" },
  { name: "year", label: "Année", type: "number" },
  { name: "director", label: "Réalisateur" },
  { name: "genres", label: "Genres", hint: "séparés par des virgules : drame, comedie" },
  { name: "duration", label: "Durée (minutes)", type: "number" },
  { name: "poster", label: "Affiche", hint: "ex. /posters/la-haine.webp" },
  { name: "synopsis", label: "Synopsis", textarea: true },
];

export function FilmForm({ action, initial = {}, submitLabel }: Props) {
  const [state, formAction] = useActionState(action, {});
  const values = state.values ?? initial;
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="max-w-2xl space-y-4">
      {FIELDS.map((f) => {
        const error = errors[f.name]?.[0];
        const describedBy = [f.hint && `${f.name}-hint`, error && `${f.name}-error`]
          .filter(Boolean)
          .join(" ") || undefined;
        const common = {
          id: f.name,
          name: f.name,
          defaultValue: values[f.name] ?? "",
          "aria-invalid": error ? true : undefined,
          "aria-describedby": describedBy,
          className: "w-full rounded border px-3 py-2",
        };
        return (
          <div key={f.name} className="space-y-1">
            <label htmlFor={f.name} className="block font-medium">
              {f.label}
            </label>
            {f.textarea ? (
              <textarea rows={4} {...common} />
            ) : (
              <input type={f.type ?? "text"} {...common} />
            )}
            {f.hint && (
              <p id={`${f.name}-hint`} className="text-sm opacity-70">
                {f.hint}
              </p>
            )}
            {error && (
              <p id={`${f.name}-error`} className="text-red-600">
                {error}
              </p>
            )}
          </div>
        );
      })}
      {state.message && (
        <p role="alert" className="text-red-600">
          {state.message}
        </p>
      )}
      <SubmitButton label={submitLabel} />
    </form>
  );
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="rounded border px-4 py-2 disabled:opacity-50"
    >
      {pending ? "Enregistrement…" : label}
    </button>
  );
}
