import { useState } from "react";
function app(){
    const [count, setCount] = useState(0);
    return(
        <div style = {{textAlign : "center",marginTop:"2rem"}}>
            <h1>
                hello react fron domo
            </h1>
            <p>Count : {count}</p>
            <button onClick={() => setCount(count + 1)}>Increment</button>

        </div>
    )
}