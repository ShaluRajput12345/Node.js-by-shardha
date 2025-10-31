import { useState } from "react";

function LudoBoard(){
    let [moves, setMoves] = useState({blue:0, yellow:0, green:0, red:0});

    let updateBlue = () =>{
         setMoves( (preMoves) =>{
            return {...preMoves, blue: preMoves.blue + 1};
         } )
    }
    let updateYellow = () =>{
         setMoves( (preMoves) =>{
            return {...preMoves, yellow: preMoves.yellow + 1};
         } )
    }
    let updateGreen = () =>{
         setMoves( (preMoves) =>{
            return {...preMoves, green: preMoves.green + 1};
         } )
    }
    let updateRed = () =>{
         setMoves( (preMoves) =>{
            return {...preMoves, red: preMoves.red + 1};
         } )
    }

    return(
        <div>
            <h2>Game Begins!</h2>
            <div className="Board">
                <p>Blue Moves = {moves.blue}</p>
                <button onClick={updateBlue} style={{backgroundColor:"blue"}}>+1</button>
                <p>Yellow Moves = {moves.yellow} </p>
                <button onClick={updateYellow} style={{backgroundColor:"yellow"}}>+1</button>
                <p>Green Moves = {moves.green} </p>
                <button onClick={updateGreen} style={{backgroundColor:"green"}}>+1</button>
                <p>Red Moves = {moves.red} </p>
                <button onClick={updateRed} style={{backgroundColor:"red"}}>+1</button>
            </div>
        </div>
    )
}

export default LudoBoard;