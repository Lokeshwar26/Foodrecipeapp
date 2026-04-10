import { useEffect, useState, useRef } from "react";
import styles from "./fooddetail.module.css";
export default function Fooddetail({ foodId }) {
  const URL = `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${foodId}`;
  const [food, setfood] = useState({});
  const topRef = useRef(null);
  useEffect(() => {
    async function fetchfood() {
      const response = await fetch(URL);
      const data = await response.json();
      console.log(data);
      setfood(data.meals[0]);
    }
    fetchfood();
  }, [foodId]);
  useEffect(() => {
    if (topRef.current) {
      topRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [food]);
  return (
    <div ref={topRef} className={styles.outbox}>
      <div>
        <h1>{food.strMeal}</h1>
        <img src={food.strMealThumb} alt={food.strMeal} />
      </div>
      <span>
        <strong>Cuisine :- {food.strArea}</strong>
        <br />
        <strong>Dietary Type :- {food.strCategory}</strong>
      </span>
      <br />
      <hr />
      <div>
        <h2>Instructions ⬇️</h2>
        {food.strInstructions}
      </div>
      <div>
        <h3>Ingredients 🍽️</h3>
        <ul>
          {[...Array(20)].map((_, i) => {
            const ingredient = food[`strIngredient${i + 1}`];
            const measure = food[`strMeasure${i + 1}`];
            if (ingredient && ingredient.trim()) {
              return (
                <li key={i}>
                  {measure?.trim() || "To taste"} - {ingredient}
                </li>
              );
            }
            return null;
          })}
        </ul>
      </div>
    </div>
  );
}
