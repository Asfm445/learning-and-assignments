import React, { useEffect, useState } from "react";
import cart from "../data/cart";
import foodData from "../data/data";

const AuthContext = React.createContext({
  cartArray: [],
  setCartArray: () => {},
});

export const AuthContextProvider = (props) => {
  const [cartArray, setCartArray] = useState([]);
  // useEffect(() => {
  //   console.log("array is changing");
  //   console.log(cartArray);
  // }, [cartArray]);
  return (
    <AuthContext.Provider
      value={{
        cartArray: cartArray,
        setCartArray: setCartArray,
      }}
    >
      {props.children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
