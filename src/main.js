// Entrada
import { renderGrid } from "./ui/characterCards.js";
import { loadCharacters } from "./views/characterView.js";

loadCharacters("rick").then(renderGrid);