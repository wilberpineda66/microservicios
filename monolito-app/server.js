const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());

let users = [
    { id: 1, nombre: "Pedro" },
    { id: 2, nombre: "Laura" }
];
// 
app.get('/users', (req, res) => {//route
    res.json(users);
});

app.post('/users', (req, res) => {//crear recursos
    const newUser = req.body;
    users.push(newUser);
    res.status(201).json(newUser);
});

let products = [
    { id: 1, nombre: "Producto A", precio: 100 },
    { id: 2, nombre: "Producto B", precio: 200 }
    
];

app.get('/products', (req, res) => {
    res.json(products);
});

app.post('/products', (req, res) => {
    const newProduct = req.body;
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.listen(port, () => {
    console.log(`Monolito app listening at http://localhost:${port}`);
});