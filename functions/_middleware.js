// Langue automatique : la page d'accueil "/" envoie vers "/fr/" les visiteurs
// francophones (selon le pays de leur adresse IP ou la langue de leur navigateur).
// Un visiteur qui clique lui-meme sur "English" depuis le site n'est pas redirige.

const PAYS_FRANCOPHONES = new Set([
  "FR", "BE", "CH", "LU", "MC", "CA",
  "GP", "MQ", "GF", "RE", "YT", "PM", "BL", "MF", "NC", "PF", "WF",
  "MA", "DZ", "TN", "SN", "CI", "CM", "ML", "BF", "NE", "TG", "BJ",
  "GA", "CG", "CD", "MG", "HT", "DJ", "KM", "GN", "TD", "CF", "BI", "RW", "MU", "SC"
]);

export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);

  if (request.method !== "GET" || url.pathname !== "/") {
    return next();
  }

  // Navigation interne (ex. clic sur le choix de langue) : on ne touche a rien.
  const referer = request.headers.get("Referer") || "";
  if (referer.includes("callkom.io")) {
    return next();
  }

  const pays = (request.cf && request.cf.country) || "";
  const langue = (request.headers.get("Accept-Language") || "").toLowerCase();
  const francophone = PAYS_FRANCOPHONES.has(pays) || langue.startsWith("fr");

  if (francophone) {
    return Response.redirect(url.origin + "/fr/" + url.search, 302);
  }
  return next();
}
