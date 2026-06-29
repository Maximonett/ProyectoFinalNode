import * as productModel from "../models/products.model.js";

// Devuelve todos los productos.
export async function getAllProducts() {
  return await productModel.findAll();
}

// Devuelve un producto por id (null si no existe).
export async function getProductById(id) {
  return await productModel.findById(id);
}

// Crea un producto y devuelve el objeto creado con su id.
export async function createProduct(data) {
  const id = await productModel.create(data);
  return { id, ...data };
}

// Elimina un producto por id.
export async function deleteProduct(id) {
  return await productModel.remove(id);
}
