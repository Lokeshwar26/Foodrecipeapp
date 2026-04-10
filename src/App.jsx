import { useState } from "react";
import Search from "./components/Search.jsx";
import Foodlist from "./components/Foodlist.jsx";
import Nav from "./components/Nav.jsx";
import styles from "./components/App.module.css";
import Recipe from "./components/Recipe.jsx";
import Innercont from "./components/Innercont.jsx";
import Fooddetail from "./components/Fooddetail.jsx";
function App() {
  const [fooddata, setFooddata] = useState([]);
  const [foodId, setfoodId] = useState("");
  return (
    <div className={`App ${styles.body}`}>
      <Nav />
      <hr />
      <Search fooddata={fooddata} setFooddata={setFooddata} />
      <br />
      <Recipe>
        <Innercont>
          <Foodlist fooddata={fooddata} setfoodId={setfoodId} />
        </Innercont>
        <Innercont>
          <Fooddetail foodId={foodId} />
        </Innercont>
      </Recipe>
    </div>
  );
}

export default App;
