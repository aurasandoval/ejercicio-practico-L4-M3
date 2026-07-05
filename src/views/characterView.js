import { fetchCharacters } from "../services/characterService.js";
import { toCharacterProfile } from "../transform/characterTransform.js";

export async function loadCharacters(name) {
  try {
    const data = await fetchCharacters(name);
    const results = data.results;
    if (!results?.length) throw new Error("NO_RESULTS");
    return results.slice(0, 6).map(toCharacterProfile);
  } catch (err) {
    if (err.message === "NO_RESULTS") {
      console.log("No se encontraron personajes.");
    } else {
      console.error("Error:", err.message);
    }
    return [];
  }
}