import mongoose from "mongoose";
import dotenv from "dotenv";

import Product from "./models/productModel.js";
import Category from "./models/categoryModel.js";
import products from "./data/products.js";

dotenv.config();

const importData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const categories = await Category.find();

const productsWithCategory = products.map((p) => {
  const category = categories.find(
    (c) => c.name === p.categoryName
  );

  return {
    ...p,
    category: category._id,
  };
});

    await Product.insertMany(productsWithCategory);

    console.log("Products Imported Successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

importData();