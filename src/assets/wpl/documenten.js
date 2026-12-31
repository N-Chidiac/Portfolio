import functionering from "./documents/functioneringsgesprek.webp";
import kernkwaliteiten from "./documents/kernkwaliteiten.webp";
import pitch from "./documents/pitch.webp";
import planning from "./documents/planningsgesprek.webp";
import probleemsituaties from "./documents/probleemsituaties.webp";

// De pdf's staan in public/downloads/. Een document zonder "file" is er nog niet
// en is dus nog niet te downloaden. "preview": afbeelding van pagina 1.
export const beoordelingen = [
  { title: "Planningsgesprek", file: "Beoordeling-Planningsgesprek.pdf", preview: planning },
  {
    title: "Functioneringsgesprek",
    file: "Beoordeling-Functioneringsgesprek.pdf",
    preview: functionering,
  },
  // Later: { title: "Evaluatiegesprek", file: "Beoordeling-Evaluatiegesprek.pdf", preview: ... }
  { title: "Evaluatiegesprek (volgt nog)" },
];

export const intervisies = [
  {
    title: "Probleemsituaties",
    file: "Opdracht_probleemsituaties_Chidiac_Nour.pdf",
    preview: probleemsituaties,
  },
  { title: "Pitch", file: "Pitch-Chidiac_Nour.pdf", preview: pitch },
  {
    title: "Kernkwaliteiten & POP",
    file: "Reflectieopdracht_kernkwaliteiten_POP_Chidiac_Nour.pdf",
    preview: kernkwaliteiten,
  },
];
