import './foods.css'
 
// Divisão dos pratos disponiveis por tipo
const CATEGORY_GROUPS=[
  { key: "entrada" , label:"Entradas", matches: ["entrada","entradas"]},
  { key: "principal", label: "Pratos Principais", matches: ["principal", "prato principal"] },
  { key: "sobremesa", label: "Sobremesas", matches: ["sobremesa", "sobremesas"] },
]


export default function Foods({title, foods=[], fallbackText,onSelectFood,groupByCategory=false}){
  function renderFoodList(items) {
    return (
      <ul className="foods">
        {items.map((food) => (
          <li key={food.id} className="food-item">
            <button onClick={() => onSelectFood(food)}>
              <img
                src={`http://localhost:3000/${food.image?.src || "no_photo_15484675.png"}`}
                alt={food.image?.alt || food.title}
                onError={(e) => {
                  e.currentTarget.onerror = null;
                  e.currentTarget.src = "http://localhost:3000/no_photo_15484675.png";
                }}
              />
              {food.price !== undefined && (
                <span className="food-price">{Number(food.price).toFixed(2)} €</span>
              )}
              <h3>{food.title}</h3>
            </button>
          </li>
        ))}
      </ul>
    );
}

//return com pratos separados por tipo
  return (
    <section className="foods-category">
      <h2>{title}</h2>
      {(!foods || foods.length === 0) && <p className="fallback-text">{fallbackText}</p>}

      {foods && foods.length > 0 && !groupByCategory && renderFoodList(foods)}

      {foods && foods.length > 0 && groupByCategory && (
        <div>
          {CATEGORY_GROUPS.map((group) => {
            const groupFoods = foods.filter((food) =>
              group.matches.includes(String(food.category || "").toLowerCase())
            );
            if (groupFoods.length === 0) return null;
            return (
              <div key={group.key}>
                <h3 className="foods-subcategory-title">{group.label}</h3>
                {renderFoodList(groupFoods)}
              </div>
            );
          })}
        </div>
)}
    </section>
  );
}


// return sem divisões por tipo de prato
  // return (
  //   <section className="foods-category">
  //     <h2>{title}</h2>
  //     {(!foods || foods.length === 0) && <p className="fallback-text">{fallbackText}</p>}
      
  //     {foods && foods.length > 0 && (
  //       <ul className="foods">
  //         {foods.map((food) => (
  //           <li key={food.id} className="food-item">
  //             <button onClick={() => onSelectFood(food)}>

  //               <img src={`http://localhost:3000/${food.image?.src || "no_photo_15484675.png"}`} alt={food.image?.alt || food.title} onError={(e) => {
  //                   e.currentTarget.onerror = null;
  //                   e.currentTarget.src = "http://localhost:3000/no_photo_15484675.png";
  //                 }}
  //               />
  //               {food.price !== undefined && (
  //                 <span className="food-price">{Number(food.price).toFixed(2)} €</span>
  //               )}
  //               <h3>{food.title}</h3>
  //             </button>
  //           </li>
  //         ))}
  //       </ul>
  //     )}
  //   </section>
  // );
