import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    const fetchMeals = async () => {
      try {
        const res = await fetch(
          "https://api.freeapi.app/api/v1/public/meals"
        );

        const data = await res.json();

        setMeals(data.data.data);
      } catch (error) {
        console.log("Error fetching meals:", error);
      }
    };

    fetchMeals();
  }, []);

  return (
    <div className="container">
      <h1 className="title">Meals Recipe App</h1>

      <div className="meals-container">
        {meals.map((meal) => (
          <div className="meal-card" key={meal.idMeal}>
            
            {/* Meal Image */}
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="meal-image"
            />

            {/* Meal Content */}
            <div className="meal-content">
              <h2 className="meal-name">{meal.strMeal}</h2>

              <div className="meal-details">
                <span>{meal.strCategory}</span>
                <span>{meal.strArea}</span>
              </div>

              <p className="meal-instructions">
                {meal.strInstructions.slice(0, 150)}...
              </p>

              <a
                href={meal.strYoutube}
                target="_blank"
                rel="noreferrer"
                className="recipe-btn"
              >
                Watch Recipe
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;