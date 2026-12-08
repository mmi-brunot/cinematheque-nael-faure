"use client";

import { useActionState } from "react";
import { addReview, type ReviewState } from "./actions";
import { SubmitButton } from "./SubmitButton";

// Exo 2 : Client Component, pour afficher les erreurs renvoyées par l'action.
// Le formulaire fonctionne toujours sans JavaScript (amélioration progressive).
export function ReviewForm({ slug }: { slug: string }) {
  const [state, formAction] = useActionState<ReviewState, FormData>(
    addReview.bind(null, slug), // le slug devient le premier argument
    {},
  );
  const errors = state.errors ?? {};

  // Un id par champ d'erreur, relié au champ par aria-describedby
  const describedBy = (field: keyof typeof errors) =>
    errors[field] ? `${field}-error` : undefined;

  return (
    <form action={formAction} className="max-w-xl space-y-4">
      <h3 className="text-xl font-semibold">Donner votre avis</h3>

      <div className="space-y-1">
        <label htmlFor="author" className="block font-medium">
          Pseudo
        </label>
        <input
          id="author"
          name="author"
          required
          minLength={2}
          maxLength={30}
          defaultValue={state.values?.author}
          aria-invalid={errors.author ? true : undefined}
          aria-describedby={describedBy("author")}
          className="w-full rounded border px-3 py-2"
        />
        {errors.author && (
          <p id="author-error" className="text-red-600">
            {errors.author[0]}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="rating" className="block font-medium">
          Note (1 à 5)
        </label>
        <input
          id="rating"
          name="rating"
          type="number"
          required
          min={1}
          max={5}
          step={1}
          defaultValue={state.values?.rating}
          aria-invalid={errors.rating ? true : undefined}
          aria-describedby={describedBy("rating")}
          className="w-24 rounded border px-3 py-2"
        />
        {errors.rating && (
          <p id="rating-error" className="text-red-600">
            {errors.rating[0]}
          </p>
        )}
      </div>

      <div className="space-y-1">
        <label htmlFor="comment" className="block font-medium">
          Commentaire
        </label>
        <textarea
          id="comment"
          name="comment"
          required
          minLength={10}
          maxLength={500}
          rows={4}
          defaultValue={state.values?.comment}
          aria-invalid={errors.comment ? true : undefined}
          aria-describedby={describedBy("comment")}
          className="w-full rounded border px-3 py-2"
        />
        {errors.comment && (
          <p id="comment-error" className="text-red-600">
            {errors.comment[0]}
          </p>
        )}
      </div>

      <SubmitButton />
      {state.message && (
        <p role="alert" className="text-red-600">
          {state.message}
        </p>
      )}
      {state.ok && <p role="status">Merci, votre avis est publié.</p>}
    </form>
  );
}
