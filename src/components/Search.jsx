import { useEffect, useState } from "react";
import styles from "./Search.module.css";
const URL = "https://www.themealdb.com/api/json/v1/1/search.php";

export default function Search({ fooddata, setFooddata }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    async function fetchData() {
      const res = await fetch(`${URL}?s=${query}`);
      const data = await res.json();
      console.log(data.meals);
      setFooddata(data.meals);
    }
    fetchData();
  }, [query]);

  return (
    <div className={styles.searchcontainer}>
      <input
        className={styles.searchinput}
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        type="text"
        placeholder="Search for a good recipe..."
      />
    </div>
  );
}
