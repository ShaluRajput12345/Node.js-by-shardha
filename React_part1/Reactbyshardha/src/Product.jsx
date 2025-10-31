import './Product.css';

function Product({title, price=1, features}){
    if(price>3000){
        return (
        <div className="Product">
            <h1>{title}</h1>
            <h3>{price}</h3>
            <p>Discount of 5%</p>
        </div>
    );
    }else{
        return (
        <div className="Product">
            <h1>{title}</h1>
            <h3>{price}</h3>
            <p>{features.map((feature) => <li>{feature}</li>)}</p>
        </div>
    );
    }
    
}

export default Product;