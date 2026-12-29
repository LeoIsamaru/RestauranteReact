import "./cards.css";
import ComponentCard from "./ComponentCard";
import { CORE_CONCEPTS } from "../../data/coreConcepts";
import sList from "../../data/shoppingList";
import ShoppingItem from "../shoppingList/shoppingList";



export default function CardBox() {
  return (
    <div className="container">
      <div className="row">
        <h5>Carregamento de Listas</h5>
 
        {CORE_CONCEPTS.map((item) => (
          <ComponentCard className="col-3" {...item} key={item.title} />
        ))}
      </div>


       <h5>Carregamento de Listas</h5>
      <div className="row">
        {sList.map((sItem) =>
        <ShoppingItem {...sItem} key={sItem.id}/>)}
      </div>
 

{/* <ShoppingItem product ={} imagem={...} > */}


    </div>
  );
}
 