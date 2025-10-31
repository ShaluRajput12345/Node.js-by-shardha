import './Product.css';

function Proudct({title, price}){
    let bk =  { backgroundColor: price>3000 ? "yellow" : "" };
    return(
        <div className="Product" style={bk} >
          <h1>{title}</h1>
          <h3>{price}</h3>
        </div>
    )
}

export default Proudct;