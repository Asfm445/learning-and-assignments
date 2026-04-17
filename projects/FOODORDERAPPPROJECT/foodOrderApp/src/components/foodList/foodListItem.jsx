import React, { useContext, useEffect, useState } from "react";
import "./foodListItem.css";
import AuthContext from "../../store/auth-context";
import foodData from "../../data/data";
function FoodListItem(props) {
  const ctx = useContext(AuthContext);
  const [amount, setAmount] = useState(props.amount);
  function handlChange(event) {
    setAmount(event.target.value);
    ctx.setCartArray((prev) => {
      return prev.map((e) => {
        if (e.id == props.id) {
          e.amount = Number(event.target.value);
        }
        return e;
      });
    });
  }
  function handleClick(e) {
    let nowItem = foodData[props.id];
    nowItem.amount = Number(amount);
    let el = ctx.cartArray.filter((e) => e.id == props.id);
    if (el.length == 0) {
      ctx.setCartArray((prev) => [...prev, nowItem]);
    }
  }
  return (
    <div className="food-list-item">
      <div className="left">
        <h3 className="name">{props.name}</h3>
        <div className="food-item-dis">{props.discription}</div>
        <div className="price">{props.price} birr</div>
      </div>
      <div className="right">
        <div className="input">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            name="amount"
            value={amount}
            onChange={handlChange}
          />
        </div>
        <button className="add-btn" id={`${props.id}`} onClick={handleClick}>
          + add
        </button>
      </div>
    </div>
  );
}

export default FoodListItem;
