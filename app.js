const express = require('express');
const path = require("path");
const app = express();

const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');
const cartRoutes = require('./routes/cartRoutes');

app.use(express.json());

app.use('/users', userRoutes);
app.use('/products', productRoutes);
app.use('/cart', cartRoutes);

app.get("/api/products", (req, res) => {
    res.sendFile(path.join(__dirname, "VIEW", "products.html"));
});


app.use((req, res) => {
  res.status(404).send("Not Found");
});


app.listen(3000, () => {
    console.log('Server is running on port 3000');
});