import type { Question } from "../models/Question";

export const questions: Question[] = [
  { id: 1, text: "Quel hook garde une valeur en mémoire ?", choices: ["useEffect", "useState", "useParams"], answerIndex: 1 },
  { id: 2, text: "Quelle commande lance le linter ?", choices: ["npm run lint", "npm run dev", "npm run pray"], answerIndex: 0 },
  { id: 3, text: "Que faut-il au bout d'un useEffect ?", choices: ["Un point", "Une prière", "Des crochets"], answerIndex: 2 },
  { id: 4, text: "Quel réveil ne sonne qu'une fois ?", choices: ["setInterval", "setTimeout", "Celui de Narjis"], answerIndex: 1 },
  { id: 5, text: "Quel mot-clé le prof déteste ?", choices: ["const", "return", "let"], answerIndex: 2 },
];