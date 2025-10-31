import Product from "./Product.jsx";

function ProductTab(){
    return (
        <>
        <Product title="phone" price="1200"/>
        <Product title="Laptop" price={4000}  />
        <Product title="Pen"  />
        </>
    )
}

export default ProductTab; 