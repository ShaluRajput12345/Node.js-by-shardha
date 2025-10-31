import './Detail.css'
import Price from './Price';

function Detail({title, idx}){
    let oldPrices = ["10,200", "25,200", "14,400", "15,500"];
    let newPrice = ["11,200", "22,200", "12,400", "14,500"]; 
    let description = [["8,000 DPI", "5 Programmable buttons"], ["intuitive surface", ["designed for iPad Pro"]], ["designed for iPad", ["new smartPhone"]], ["wireless","high quality"]]
    return(
        <div className="Detail">
            <h1>{title}</h1>
            <p>{description[idx][0]}</p>
            <p>{description[idx][1]}</p>
            <Price oldPrice={oldPrices[idx]} newPrice={newPrice[idx]}/>
        </div>
    )
}

export default Detail;