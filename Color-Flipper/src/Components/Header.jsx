import React, { useState } from "react";
// import "./App.css"; 

const Header = () => {

   let[count,SetCount]=useState(0)

    function increase(){
        SetCount(count+1)

    }

    function decrease(){
        SetCount(count-1)

    }
    function reset(){
        SetCount(0)
    }
  return (
    
      <div id="counter-box">
      <h1>{count}</h1>
      <button className="increase" onClick={increase}>+</button>
      <button className="decrease" onClick={decrease}>-</button>
      <button className="reset" onClick={reset}>0</button>
    </div>
  );
};

export default Header;
