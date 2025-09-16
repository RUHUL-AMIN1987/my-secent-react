import { useState } from "react";
export default function Batsman() {
    const [runs, setRuns] = useState(0)
    const handel1 = () => {
       const newNum = runs + 1;
       setRuns(newNum);
    }
    const handel4 = () =>{
       const newNum = runs + 4;
        setRuns(newNum);
    }
    const handel6 = () =>{
        const newNum = runs + 6;
        setRuns(newNum);
    }
    return(
        <div>
            <h2>Player Form Bangladesh</h2>
            <h1>Score: {runs}</h1>
            <button onClick={handel1}>Single Run</button>
            <button onClick={handel4}>Four Run</button>
            <button onClick={handel6}>Six Run</button>
        </div>
    )
}