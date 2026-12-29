import './foods.css'
 
export default function Foods({ title, foods = [], fallbackText, onSelectFood }) {
  return (
    <section className="foods-category">
      <h2>{title}</h2>
      {(!foods || foods.length === 0) && <p className="fallback-text">{fallbackText}</p>}
      {foods && foods.length > 0 && (
        <ul className="foods">
          {foods.map((food) => (
            <li key={food.id} className="food-item">
              <button onClick={() => onSelectFood(food)}>
                <img src={`http://localhost:3000/${food.image.src}`} alt={food.image.alt} />
                {food.price !== undefined && (
                  <span className="food-price">{Number(food.price).toFixed(2)} €</span>
                )}
                <h3>{food.title}</h3>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
 
 