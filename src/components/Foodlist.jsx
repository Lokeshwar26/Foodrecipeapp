import Fooditem from "./Fooditem";

export default function Foodlist({ fooddata, setfoodId }) {
  return (
    <div>
      {fooddata.map((food) => (
        <Fooditem setfoodId={setfoodId} key={food.idMeal} food={food} />
      ))}
    </div>
  );
}
