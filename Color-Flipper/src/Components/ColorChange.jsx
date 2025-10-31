import React, { useState } from "react";
// import "./App.css";

const ColorChange = () => {
  let [color, setColor] = useState("#ffffff");

  function changeColor() {
    let Letter = "0123456789ABCDEF";
    let hex = "#";
    // console.log(RandomColor);

    for (let i = 0; i < 6; i++) {
      hex += Letter[Math.floor(Math.random() * 16)];
    }

    setColor(hex);
    // console.log(setColor);
   
  }
   let textColor;

    if (color === "#ffffff") {
      textColor = "black";
    } else {
      textColor = "white";
    }

  return (
    <div id="outer-box" style={{ background: color ,color: textColor }}>
      <h1>Color Change</h1>
      <button onClick={changeColor}>Change</button>
      <h1>{color}</h1>
    </div>
  );
};

export default ColorChange;
