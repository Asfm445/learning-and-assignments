import React, { useContext, useEffect, useState } from "react";
import "./mainheader.css";
import cartImage from "../../emages/cartImage.png";
import AuthContext from "../../store/auth-context";
function Header(props) {
  const ctx = useContext(AuthContext);
  let ins = 0;
  ctx.cartArray.forEach((e) => {
    ins += e.amount;
  });
  return (
    <div className="header">
      <div className="nav">
        <h2 className="logo">ReactMeals</h2>
        <div className="cart" onClick={() => props.setIsDisplay(true)}>
          <img className="cart-image" src={cartImage} alt="hfgh" />
          <div>your cart</div>
          <div className="amount">{ins}</div>
        </div>
      </div>
    </div>
  );
}

export default Header;
