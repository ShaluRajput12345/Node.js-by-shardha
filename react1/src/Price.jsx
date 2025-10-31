function Price({oldPrice, newPrice}){
    let old = {
        textDecoration : "line-through",
    }
    let b = {
        fontWeight : "bold",
    }
    let bg = {
        backgroundColor : "pink",
        height : "20px",
        borderBottomLeftRadius : "10px",
        borderBottomRightRadius : "10px",
    }
    return(
        <div style={bg}>
            <span style={old}>{oldPrice}</span>
            &nbsp;&nbsp;&nbsp;
            <span style={b}>{newPrice}</span>
        </div>
    )
}

export default Price;