const recipesList = document.querySelector("#recipes-list");
const addRecipeButton = document.querySelector("#add-recipe-btn");
const addRecipeContainer = document.querySelector("#add-recipe");

addRecipeButton.addEventListener("click", () => {
    addRecipeContainer.innerHTML =
    `<form id="recipe-form">
    <input name="title" type="text" placeholder="Titre" required>
    <input name="duration" type="number" placeholder="Durée en minutes" min="1" required>
    <button type="submit">Ajouter</button>
    </form>`;
    const form = document.querySelector("#recipe-form");

    form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const title = formData.get("title").trim();
    const duration = Number(formData.get("duration"));


    const card = document.createElement("div");
    card.classList.add("recipe-card");

    const information = document.createElement("div");

    const heading = document.createElement("h2");
    heading.textContent = title;

    const durationText = document.createElement("p");
    durationText.textContent = `⏱️ ${duration} min`;

    information.appendChild(heading);
    information.appendChild(durationText);
    card.appendChild(information);

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.textContent = "Supprimer";
    deleteButton.classList.add("delete-btn");

    card.appendChild(deleteButton);


    recipesList.appendChild(card);
    addRecipeContainer.replaceChildren();
    });
});

recipesList.addEventListener("click", (event) => {
    const deleteButton = event.target.closest(".delete-btn");

    if (!deleteButton) return;

    const card = deleteButton.closest(".recipe-card");
    card.remove();
});

const searchInput = document.querySelector("#search");

searchInput.addEventListener("input", () => {
  const search = searchInput.value.trim().toLowerCase();
  const cards = recipesList.querySelectorAll(".recipe-card");

  for (const card of cards) {
    const title = card.querySelector("h2").textContent.toLowerCase();
    card.classList.toggle("hidden", !title.includes(search));
  }
});
