import express from 'express';
import { fileURLToPath } from 'url';
import mongoose from 'mongoose';
import cors from 'cors';
import productRouter from './routes/product.route.js';
import path from 'path';
import dotenv from 'dotenv';

dotenv.config();

// async function setProduct(product: ProductData): Promise<ProductData> {
// const prod = await new Product(product).save();
// return prod;
// }

//Get port
const port = process.env.PORT || 5000;

// Add __filename & __dirname variables to ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//Call express
const app = express();

//Add middleware
app.use(cors());
app.use(express.urlencoded({ extended: false }));
app.use(express.json());
app.use(express.static('./public'));

//Add Routes
app.get('/', (req, res) => {
  res.status(200).sendFile(path.resolve(__dirname, './navbar-app/index.html'));
});

app.get('/about', (req, res) => {
  const query = req.query;
  console.log(query);
  res.status(200).json({ confirmation: true, data: query });
});

app.use('/api/products', productRouter);

app.use((req, res) => {
  res.status(400).send('<h1>Not Found</h1>');
});

//Connecting to sever
const uri_DB: string =
  process.env.URI_DB! || 'mongodb://localhost:27017/express-tutorial'; //Insert your MongoDB local host or atlas database string
mongoose
  .connect(uri_DB)
  .then(() => {
    console.log('Connected to MongoDB');
    app.listen(port, () => {
      console.log(`App listening at http://localhost:${port}`);
    });
  })
  .catch(() => {
    console.log('connection failed to MongoDB');
  });
