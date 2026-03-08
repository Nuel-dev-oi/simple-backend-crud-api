import { Schema, model, Document } from 'mongoose';

interface IProduct extends Document {
  name: string;
  quantity: number;
  price: number;
  image?: string;
}

const ProductSchema = new Schema<IProduct>(
  {
    name: {
      type: String,
      required: [true, 'Please enter a product name'],
      unique: true,
    },
    quantity: {
      type: Number,
      required: [true, 'Please enter a quantity'],
      default: 0,
    },
    price: {
      type: Number,
      required: true,
      default: 0,
    },
    image: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  },
);

const Product = model<IProduct>('Product', ProductSchema);

export default Product;
