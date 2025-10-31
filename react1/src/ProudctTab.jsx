import Proudct from "./Product.jsx";

function ProductTab(){
    return(
        <div>
            <Proudct title="Phone" price={4000} />
            <Proudct title="Phone" price={2000} />
            <Proudct title="Phone" price={5000} />
        </div>
    )
}

export default ProductTab;