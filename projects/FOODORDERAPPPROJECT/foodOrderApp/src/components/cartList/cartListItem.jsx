import React, { useContext } from "react";
import "./cartListItem.css";
import AuthContext from "../../store/auth-context";
function CartListItem(props) {
  const ctx = useContext(AuthContext);
  function handleClick(e) {
    const typ = e.target.id;

    // Use functional updates for state setting
    ctx.setCartArray((prev) => {
      const newArray = [...prev]; // Create a shallow copy of the array

      if (typ === "dec") {
        if (newArray[props.index].amount === 1) {
          return newArray.filter((_, i) => i !== props.index);
        } else {
          newArray[props.index] = {
            ...newArray[props.index],
            amount: newArray[props.index].amount - 1,
          };
        }
      } else if (typ === "inc") {
        newArray[props.index] = {
          ...newArray[props.index],
          amount: newArray[props.index].amount + 1,
        };
      }

      return newArray; // Return the new array
    });
  }

  return (
    <div className="food-list-item cart-list-item">
      <div className="left">
        <h3 className="name">{props.item.name}</h3>
        <div className="pri-amo">
          <div className="price">{props.item.price} birr</div>
          <div className="am">{ctx.cartArray[props.index].amount}</div>
        </div>
      </div>
      <div className="right2">
        <button className="minus-btn inc-btn" id="dec" onClick={handleClick}>
          -
        </button>
        <button className="plus-btn inc-btn" id="inc" onClick={handleClick}>
          +
        </button>
      </div>
    </div>
  );
}

export default CartListItem;
