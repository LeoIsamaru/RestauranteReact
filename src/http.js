export async function updateMenu(ownerMenu) {
  const response = await fetch("http://localhost:3000/user-foods", {
    method: "PUT",
    body: JSON.stringify({ foods:  ownerMenu}),
    headers: {
      "Content-Type": "application/json",
    },
  });
 
  const data = await response.json();
 
  if (!response.ok) {
    throw new Error(data.message || "Falha ao atualizar o menu.");
  }
 
  return data.message;
}


export async function addFood(food) {
  const response = await fetch("http://localhost:3000/create-food", {
    method: "POST",
    body: JSON.stringify(food),
    headers: { "Content-Type": "application/json" },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Falha ao adicionar o prato.");
  }

  return data.message;
}