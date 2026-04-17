import React, { useContext } from "react";
import "./foodlist.css";
import FoodListItem from "./foodListItem";
import foodData from "../../data/data";
import AuthContext from "../../store/auth-context";

function FoodList() {
  console.log("foodlist evaluated");
  return (
    <div className="list">
      {foodData.map((e) => {
        return (
          <FoodListItem
            name={e.name}
            discription={e.discription}
            price={e.price}
            amount={1}
            id={e.id}
            key={e.id}
          ></FoodListItem>
        );
      })}
    </div>
  );
}

export default React.memo(FoodList);
