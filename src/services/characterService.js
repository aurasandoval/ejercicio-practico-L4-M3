function buildUrl(name) {
  const base = "https://rickandmortyapi.com/api/character/";
  const params = new URLSearchParams({ name });
  return `${base}?${params.toString()}`;
}

export async function fetchCharacters(name) {
  const url = buildUrl(name);
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}