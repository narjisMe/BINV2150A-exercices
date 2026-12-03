const title = document.querySelector("h1");
console.log(title.textContent);

const recipeTitle = document.querySelector("h2");
recipeTitle.textContent = "Recette modifiée";

const recipeCard = document.querySelector(".recipe-card");

const preparation = document.createElement("p");
preparation.textContent = "Temps de préparation : 30 min";

recipeCard.appendChild(preparation);

const recipes = [
  { id: 1, title: "Pâtes Carbonara", duration: 20 },
  { id: 2, title: "Salade composée", duration: 15 },
  { id: 3, title: "Lasagnes", duration: 60 },
  { id: 4, title: "Crêpes", duration: 30 },
];

console.log(recipes);
console.log(recipes[0].title);

const recipesContainer = document.querySelector("#recipes");

for (const recipe of recipes) {
  const card = document.createElement("div");
  card.classList.add("recipe-card");

  if(recipe.duration <= 20){
    card.classList.add("quick");
  }
  const heading = document.createElement("h2");
  heading.textContent = recipe.title;

  card.appendChild(heading);
  recipesContainer.appendChild(card);

  const duration = document.createElement("p");
  duration.textContent = `Durée : ${recipe.duration} min`;
  card.appendChild(duration);

  const button = document.createElement("button");
  button.textContent = "Voir";
  button.dataset.id = recipe.id;

  card.appendChild(button);

}

const count = document.querySelector("#count");
count.textContent = `${recipes.length} recettes`;

