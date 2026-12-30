import express from 'express';
import cors from 'cors';
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json({limit: '10mb'}));

const readData = () =>{
    try{
        const data = fs.readFileSync('db.json');
        return JSON.parse(data);
    }catch (error) {
        console.error(error);
    }
};

const writeData = (data) =>{
    try{
        fs.writeFileSync('db.json', JSON.stringify(data));
    }catch (error) {
        console.error(error);
    }
};

app.get('/', (req, res) => {
  res.send('Welcome to my first API with node');
});

app.get('/productos', (req, res) => {
  const data = readData();
  res.json(data);
});

app.get('/productos/:id', (req, res) => {
  const data = readData();
  const product = data.productos.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ message: 'Producto No Encontrado' });
  }
});

app.post('/productos', (req, res) => {
  const data = readData();
  const newProduct = req.body;
  if (!newProduct.nombre || !newProduct.precio || newProduct.precio <= 0) {
    return res.status(400).json({ message: 'Faltan campos requeridos o el precio es inválido' });
  }
  const newId = data.productos.length > 0 ? data.productos[data.productos.length - 1].id + 1 : 1;
  newProduct.id = newId;
  data.productos.push(newProduct);
  writeData(data);
  res.status(201).json({message: 'Producto agregado correctamente', producto: newProduct});
});

app.put('/productos/:id', (req, res) => {
  const data = readData();
  const productIndex = data.productos.findIndex(p => p.id === parseInt(req.params.id));
  if (productIndex === -1) {
    return res.status(404).json({ message: 'Producto No Encontrado' });
  }
  const updatedProduct = { ...data.productos[productIndex], ...req.body, id: data.productos[productIndex].id };
  data.productos[productIndex] = updatedProduct;
  writeData(data);
  res.json({ message: 'Producto actualizado correctamente', producto: updatedProduct });
});

app.delete('/productos/:id', (req, res) => {
  const data = readData();
  const productIndex = data.productos.findIndex(p => p.id === parseInt(req.params.id));
  if (productIndex === -1) {
    return res.status(404).json({ message: 'Producto No Encontrado' });
  }
  data.productos.splice(productIndex, 1);
  writeData(data);
  res.json({ message: 'Producto eliminado correctamente' });
});

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});