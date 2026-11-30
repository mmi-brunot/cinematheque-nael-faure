/**
 * Transforme un texte en slug d'URL :
 * « Olivier Nakache et Éric Toledano » → « olivier-nakache-et-eric-toledano ».
 */
export function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "") // retire les accents
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
