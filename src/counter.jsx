import { useState } from "react";

export default function Counter (){
    const [count, setCount] = useState(0);
    const handel = () =>{
        const newCount = count + 1;
        setCount(newCount);
    }
    
    const counterStyle ={
    border: '2px solid green'
   };
   return(
    <div style={counterStyle}>
        <h3>counter: {count} </h3>
        <button onClick={handel}>Add</button>
    </div>
 )
}
 