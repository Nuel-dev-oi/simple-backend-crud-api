import express from 'express';
import Product from '../models/product.model.js';

interface ProductData {
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

const getProducts = (req: express.Request, res: express.Response) => {
  Product.find()
    .then((data: ProductData[]) => {
      res.status(200).send({ confirmation: 'success', data: data });
    })
    .catch((err: Error) => {
      console.log(err.message);
      res.status(500).json({ message: err.message });
    });
};

const createProduct = (req: express.Request, res: express.Response) => {
  const { name, quantity, price } = req.body;
  const body = {
    name,
    price: Number(price),
    quantity: Number(quantity),
  };
  new Product(body)
    .save()
    .then(() => {
      res.status(200).json({ confirmation: 'success', 'data sent': body });
    })
    .catch((err: Error) => {
      const { name, quantity, price } = req.query;
      console.log(err.message);
      if (!name || !quantity || !price) {
        return res
          .status(400)
          .json({ confirmation: 'name, quantity and price are required' });
      }
      res.status(500).json({ confirmation: 'Server Error' });
    });
};

const getProduct = async (req: express.Request, res: express.Response) => {
  const { id: productId } = req.params;
  console.log(productId);
  try {
    const product = await Product.findById(productId);
    res.status(200).json({ confirmation: 'successful', data: product });
  } catch (err) {
    console.log(err);
    if (err instanceof Error) {
      res
        .status(404)
        .json({ confirmation: 'failure', error: 'Product not found' });
    } else {
      res
        .status(404)
        .json({ confirmation: 'failure', error: 'Product not found' });
    }
  }
  res.send('successfull');
};

const updateProduct = async (req: express.Request, res: express.Response) => {
  const { id } = req.params;
  const update = req.body;
  try {
    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      { $set: { ...update } },
      { new: true },
    );
    res.status(200).json({ confirmation: 'updated', data: updatedProduct });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

const deleteProduct = async (req: express.Request, res: express.Response) => {
  const { id } = req.params;
  try {
    const deletedProduct = await Product.findByIdAndDelete(id);
    res.status(200).json({ confirmation: 'deleted', data: deletedProduct });
  } catch (err) {
    res.status(500).json({ error: err });
  }
};

export { getProducts, createProduct, getProduct, updateProduct, deleteProduct };
