import { useState } from "react";

function Likebutton(){

    let [isLike, setIsLike] = useState(false);
    let [click, setClicks] = useState(0);

    let clicked = () =>{
        setIsLike(!isLike);
        setClicks(click+1);
    }

        return(
            <div>
                <h1>This is like button</h1>
                <h2>Count ={click}</h2>
                <p onClick={clicked}>
                    {isLike ? <i className="fa-solid fa-heart" style={{color:"red"}}></i> : <i className="fa-regular fa-heart"></i>}
                </p>
            </div>
        )
}

{/* <i class="fa-regular fa-heart"></i> */}

export default Likebutton;