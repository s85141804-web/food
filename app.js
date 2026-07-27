const container = document.getElementById("container");
const search = document.getElementById("search")


search.oninput = () => {



fetch(`https://themealdb.com/api/json/v1/1/search.php?s= ${search.value}`)
  .then((res) => res.json())
  .then((food) => {
    container.innerHTML = ""
    if (!food.meals) return;

    const cardsHTML = food.meals
      .map((el) => {
        // Собираем ингредиенты и их пропорции в один список
        const ingredientsList = [];
        for (let i = 1; i <= 20; i++) {
          const ingredient = el[`strIngredient${i}`];
          const measure = el[`strMeasure${i}`];

          if (ingredient && ingredient.trim() !== "") {
            ingredientsList.push(`<li>${measure ? measure.trim() : ""} ${ingredient.trim()}</li>`);
          }
        }

        // Формируем карточку с полными данными
        return `
        <div class="card">
          <img class="card-img" src="${el.strMealThumb}" alt="${el.strMeal}">
          <div class="card-content">
            <h2 class="card-title">${el.strMeal}</h2>
            
            <div class="card-meta">
              ${el.strCategory ? `<span class="badge">${el.strCategory}</span>` : ""}
              ${el.strArea ? `<span class="badge badge-area">${el.strArea}</span>` : ""}
            </div>

            <div class="card-section">
              <h3>Ингредиенты:</h3>
              <ul class="ingredients-list">
                ${ingredientsList.join("")}
              </ul>
            </div>

            <div class="card-section">
              <h3>Инструкция:</h3>
              <p class="instructions">${el.strInstructions}</p>
            </div>

            ${
              el.strYoutube
                ? `<a class="btn-youtube" href="${el.strYoutube}" target="_blank" rel="noopener noreferrer">Смотреть на YouTube</a>`
                : ""
            }
          </div>
        </div>
      `;
      })
      .join("");

    container.innerHTML = cardsHTML;
  })
  .catch((err) => console.error("Ошибка при получении данных:", err));

}