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

// Carrega os pedidos existentes
export async function fetchOrders() {
  const response = await fetch("http://localhost:3000/orders")
  const data = await response.json();

  if (!response.ok){throw new Error(data.message||"Falha ao carregar pedidos.")}
  return data.orders||[];
}


// Cria o pedido
export async function createOrder(order){
  const response = await fetch("http://localhost:3000/orders",{
  method:"POST", body: JSON.stringify(order), headers:{"Content-Type": "application/json"},});

  const data = await response.json();

  if (!response.ok){
    throw new Error(data.message||"Falha ao efetuar o pedido.");
  }
return data;
}


// Atualizar estados do pedido
export async function updateOrderStatus(orderId, status){
  const response = await fetch(`http://localhost:3000/orders/${orderId}`,{
      method:"PUT", body: JSON.stringify({status}), headers:{"Content-Type": "application/json"},});

    const data = await response.json();

      if (!response.ok){
    throw new Error(data.message||"Falha ao efetuar o pedido.");
  }
return data;
}


// Cria os pratos no menu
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