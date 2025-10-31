const changeColor = ()=>{
    const bt = document.getElementById("btn");
    bt.style.backgroundColor = "red";
}

const textColor = ()=>{
    const tc = document.getElementById("text");
    tc.style.color = "purple";
}

const doubleClick = ()=>{
    const db = document.getElementById("h2")
    db.style.fontSize = "40px";
}

function Button(){
    return(
        <div>
            <button id="btn"
            onClick={changeColor}
            style={{
                backgroundColor : "lightblue"
            }}
            >Click me</button>
            <p id="text"
            onMouseOver={textColor}
            style={{
                backgroundColor : "lightblue"
            }}
            >Lorem ipsum dolor sit amet.</p>
            <h2 id="h2" onDoubleClick={doubleClick}>Click me two times</h2>
        </div>
    )
}

export default Button;