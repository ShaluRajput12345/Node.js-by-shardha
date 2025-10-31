import Detail from "./detail";

function BigBox(){
    let sty = {
        display : "flex",
        flexWrap : "wrap",
    }

    return(
        <div style={sty}>
            <Detail title="ABC" idx={0}/>
            <Detail title="DEF" idx={1}/>
            <Detail title="GHI" idx={2}/>
            <Detail title="JKL" idx={3}/>
        </div>
    )
}

export default BigBox;