import React, { useContext } from "react";
import AuthContext from "../../store/auth-context";
import CartListItem from "./cartListItem";
import "./cartList.css";

function CartList(props) {
  console.log("cart list is evaluated");
  const ctx = useContext(AuthContext);
  let totam = 0;
  ctx.cartArray.forEach((e) => {
    totam += e.price * e.amount;
  });
  return (
    <div className="cart-list">
      <div className="list">
        {ctx.cartArray.map((e, i) => {
          return <CartListItem item={e} key={e.id} index={i}></CartListItem>;
        })}
        <div className="food-list-item">
          <h2>Total amount</h2>
          <div className="tot-price">{totam} birr</div>
        </div>
        <div className="close-order-buttons">
          <button
            className="close-btn"
            onClick={() => props.setIsDisplay(false)}
          >
            close
          </button>
          <button
            className="order-btn"
            onClick={() => console.log("ordering...")}
          >
            order
          </button>
        </div>
      </div>
    </div>
  );
}

export default CartList;
