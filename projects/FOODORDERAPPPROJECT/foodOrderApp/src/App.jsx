import { useContext, useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Header from "./components/MainHeader/mainheader";
import Home from "./components/home/home";
import CartList from "./components/cartList/cartList";

function App() {
  const [isDisplay, setIsDisplay] = useState(false);
  return (
    <>
      {isDisplay && <CartList setIsDisplay={setIsDisplay}></CartList>}
      <Header setIsDisplay={setIsDisplay}></Header>
      <Home></Home>
    </>
  );
}

export default App;
