import * as productService from "../services/products.service.js";

// GET /api/products -> devuelve todos los productos.
export const getAllProducts = async (req, res) => {
  try {
    const products = await productService.getAllProducts();
    res.status(200).json(products);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener los productos" });
  }
};

// GET /api/products/:id -> devuelve un producto por id.
export const getProductById = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    res.status(200).json(product);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al obtener el producto" });
  }
};

// POST /api/products/create -> crea un producto nuevo.
export const createProduct = async (req, res) => {
  try {
    const { nombre, precio, categoria, stock } = req.body;
    if (!nombre || precio === undefined) {
      return res
        .status(400)
        .json({ message: "Faltan datos obligatorios: nombre y precio" });
    }
    const nuevo = await productService.createProduct({
      nombre,
      precio,
      categoria,
      stock,
    });
    res.status(201).json(nuevo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al crear el producto" });
  }
};

// DELETE /api/products/:id -> elimina un producto por id.
export const deleteProduct = async (req, res) => {
  try {
    const { id } = req.params;
    const product = await productService.getProductById(id);
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }
    await productService.deleteProduct(id);
    res.status(200).json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Error al eliminar el producto" });
  }
};
