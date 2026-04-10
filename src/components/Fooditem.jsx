import styles from "./Fooditem.module.css";
export default function Fooditem({ food, setfoodId }) {
  return (
    <div className={styles.itemcont}>
      <img
        className={styles.itemimage}
        src={food.strMealThumb}
        alt={food.strMeal}
      />
      <div className={styles.itemname}>
        <p>{food.strMeal}</p>
      </div>
      <button
        onClick={() => {
          console.log(food.idMeal);
          setfoodId(food.idMeal);
        }}
        className={styles.buttonitem}
      >
        View recipe
      </button>
    </div>
  );
}
