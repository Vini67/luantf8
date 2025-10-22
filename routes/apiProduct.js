import { Router } from "express";
import ListProductController from "../app/Http/Controllers/Product/Api/ListProductController.js";
import CreateProductController from "../app/Http/Controllers/Product/Api/CreateProductController.js";
import DeleteProductController from "../app/Http/Controllers/Product/Api/DeleteProductController.js";

export const apiProduct = (() => {
  const router = Router();

  // GET → Listar todos os produtos
  router.get("/", ListProductController);

  // POST → Criar novo produto
  router.post("/", CreateProductController);

  // DELETE → Deletar produto pelo ID
  router.delete("/:id", DeleteProductController);

  return router;
})();
