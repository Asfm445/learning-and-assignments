import React from "react";
import "./mdiscription.css";
function MDiscription() {
  console.log("mdiscription is also evaluated");
  return (
    <div className="discription">
      <p className="p1">
        choose your favorite meal from our broad selection any enjoy a delicious
        linch or dinner at home
      </p>
      <p className="p2">
        All our meals are cooked with high-quality ingresients, just-in-time and
        of xourse by exprienced shefs!
      </p>
    </div>
  );
}

export default React.memo(MDiscription);
