// API des films pour la séance 3 : un vrai service HTTP, volontairement lent.
// Lancement : npm run api (dans un second terminal, à côté de npm run dev).
//
//   GET /films                   les 12 films
//   GET /films/{slug}            un film (404 si le slug est inconnu)
//   GET /films/{slug}/reviews    les avis du film
//   GET /films/{slug}/similar    jusqu'à 3 films qui partagent un genre
//
// Délai artificiel : 1 s par requête par défaut.
//   API_DELAY=2000 npm run api   (ou ?delay=2000 dans l'URL, ?delay=0 pour le couper)
// Port : 4000 par défaut (API_PORT=4001 npm run api).
//
// Aucune dépendance : seulement les modules de Node.js.

import { createServer } from "node:http";
import { readFile } from "node:fs/promises";

const PORT = Number(process.env.API_PORT ?? 4000);
const DEFAULT_DELAY = Number(process.env.API_DELAY ?? 1000);

const readJson = async (file) =>
  JSON.parse(await readFile(new URL(`../data/${file}`, import.meta.url), "utf8"));

const films = await readJson("films.json");
const reviews = await readJson("reviews.json");

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function send(res, status, body) {
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(body, null, 2));
}

function similarTo(film) {
  return films
    .filter((f) => f.slug !== film.slug)
    .map((f) => ({
      film: f,
      shared: f.genres.filter((g) => film.genres.includes(g)).length,
    }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => b.shared - a.shared || a.film.title.localeCompare(b.film.title, "fr"))
    .slice(0, 3)
    .map((x) => x.film);
}

const server = createServer(async (req, res) => {
  const url = new URL(req.url ?? "/", `http://localhost:${PORT}`);
  const started = Date.now();

  if (req.method !== "GET") return send(res, 405, { error: "Méthode non autorisée" });

  const param = url.searchParams.get("delay");
  const delay = param !== null && !Number.isNaN(Number(param)) ? Number(param) : DEFAULT_DELAY;
  await sleep(delay);

  const [, root, slug, sub, ...rest] = url.pathname.replace(/\/+$/, "").split("/");
  let status = 200;
  let body;

  if (root !== "films" || rest.length > 0) {
    status = 404;
    body = { error: "Route inconnue", routes: ["/films", "/films/{slug}", "/films/{slug}/reviews", "/films/{slug}/similar"] };
  } else if (!slug) {
    body = films;
  } else {
    const film = films.find((f) => f.slug === slug);
    if (!film) {
      status = 404;
      body = { error: `Film introuvable : ${slug}` };
    } else if (!sub) {
      body = film;
    } else if (sub === "reviews") {
      body = reviews.filter((r) => r.filmSlug === slug);
    } else if (sub === "similar") {
      body = similarTo(film);
    } else {
      status = 404;
      body = { error: "Route inconnue" };
    }
  }

  send(res, status, body);
  console.log(`${status} GET ${url.pathname}${url.search} (${Date.now() - started} ms)`);
});

server.listen(PORT, () => {
  console.log(`API des films : http://localhost:${PORT}/films (délai ${DEFAULT_DELAY} ms)`);
});
