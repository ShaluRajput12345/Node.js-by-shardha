import { useState } from "react"

function UnderStandCallback(){

    let [Count, setCount] = useState(0);
    let click = () =>{
        setCount((currvalue) =>{
            return currvalue+1;
        })

        setCount((currvalue) =>{
            return currvalue+1;
        })
        setCount((currvalue) =>{
            return currvalue+1;
        })

    }

    return(
        <div>
            <h1>Count = {Count} </h1>
            <button onClick={click}>click me</button>
        </div>

    )
}

export default UnderStandCallback;