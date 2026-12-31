import fs from "node:fs/promises";
import bodyParser from "body-parser";
import express from "express";

const app = express();

app.use(express.static("./images"));
app.use(bodyParser.json());

app.use((req, res, next) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, PUT, POST");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");
  next();
});

app.get("/foods", async (req, res) => {
  const fileContent = await fs.readFile("./data/foods.json");
  const foodsData = JSON.parse(fileContent);
  res.status(200).json({ foods: foodsData });
});

app.get("/user-foods", async (req, res) => {
  const fileContent = await fs.readFile("./data/user-foods.json");
  const foods = JSON.parse(fileContent);
  res.status(200).json({ foods });
});

app.get("/users", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);
  res.status(200).json({ users });
});

app.put("/user-foods", async (req, res) => {
  const foods = req.body.foods;
  await fs.writeFile("./data/user-foods.json", JSON.stringify(foods));
  res.status(200).json({ message: "User foods updated!" });
});

// rota de registo
app.post("/signup", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const newUser = req.body;
  users.push(newUser);

  await fs.writeFile("./data/users.json", JSON.stringify(users, null, 2));
  res.status(200).json({ message: "User Inserted!" });
});

// rota de login
app.post("/login", async (req, res) => {
  const fileContent = await fs.readFile("./data/users.json");
  const users = JSON.parse(fileContent);

  const email = req.body.email;
  const password = req.body.password;

  const login = users.find((u) => u.email === email && u.password === password);

  if (!login) {
    return res.status(422).json({
      message: "Invalid credentials.",
      errors: { credentials: "Invalid email or password entered." },
    });
  }

  const AuthUser = {
    name: login.name,
    role: login.role,
  };

  res.json(AuthUser);
});

// Adicionar food
app.post("/create-food", async (req, res) => {
  try {
    const newFood = req.body;
    const price = Number(newFood.price);

    if (!newFood.id || !newFood.title || newFood.price === undefined || Number.isNaN(price) || price < 0) {
      return res.status(400).json({ message: "Dados em falta ou inválidos" });
    }

    const fileContent = await fs.readFile("./data/foods.json");
    const foods = JSON.parse(fileContent);

      foods.push({ ...newFood, price });

    await fs.writeFile("./data/foods.json", JSON.stringify(foods, null, 2));
    res.status(200).json({ message: "Prato adicionado!" });
  } catch (err) {
    res.status(500).json({ message: "Erro ao guardar o prato!" });
  }
});


// Listar pedidos (Cozinha e Gestor)
app.get("/orders", async (req, res) => {
  try {
    const fileContent = await fs.readFile("./data/orders.json");
    const orders = JSON.parse(fileContent);
    res.status(200).json({ orders });
  } catch (err) {
    res.status(500).json({ message: "Erro ao carregar pedidos." });
  }
});


// Criar pedido (Consumidor)
app.post("/orders", async (req, res) => {
  try {
    const { customerName, items, total } = req.body;
    if (!customerName || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: "Selecione pelo menos um prato para efetuar o pedido." });
    }
    const fileContent = await fs.readFile("./data/orders.json");
    const orders = JSON.parse(fileContent);
    const newOrder = {
      id: `ord-${Date.now()}`,
      customerName,
      items,
      total: Number(total) || 0,
      status: "pendente",
      createdAt: new Date().toISOString(),
    };
    orders.push(newOrder);
    await fs.writeFile("./data/orders.json", JSON.stringify(orders, null, 2));
    res.status(201).json({ message: "Pedido efetuado com sucesso!", order: newOrder });
  } catch (err) {
    res.status(500).json({ message: "Erro ao registar pedido." });
  }
});


// Atualizar estado do pedido (Cozinha)
app.put("/orders/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const validStatuses = ["pendente", "em confecção", "entregue"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Estado inválido." });
    }
    const fileContent = await fs.readFile("./data/orders.json");
    const orders = JSON.parse(fileContent);
    const index = orders.findIndex((order) => order.id === id);
    if (index === -1) {
      return res.status(404).json({ message: "Pedido não encontrado." });
    }
    orders[index] = { ...orders[index], status };
    await fs.writeFile("./data/orders.json", JSON.stringify(orders, null, 2));
    res.status(200).json({ message: "Estado do pedido atualizado!", order: orders[index] });
  } catch (err) {
    res.status(500).json({ message: "Erro ao atualizar estado do pedido." });
  }
});


// 404
app.use((req, res, next) => {
  if (req.method === "OPTIONS") {
    return next();
  }
  res.status(404).json({ message: "404 - Not Found" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000/foods");
});

