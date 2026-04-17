import React from "react";
import "./home.css";
import MDiscription from "../middleDiscription/mdiscription";
import FoodList from "../foodList/foodList";
function Home() {
  console.log("home is evaluated");
  return (
    <div className="home">
      <MDiscription></MDiscription>
      <FoodList></FoodList>
    </div>
  );
}

export default Home;
