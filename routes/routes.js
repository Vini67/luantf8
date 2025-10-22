
import { Router } from "express";
import { apiUser } from "./apiUser.js";
import { apiProduct } from "./apiProduct.js";
import web from "./web.js";
import CorsMiddleware from "../app/Http/Middlewares/CorsMiddleware.js";
import JwtVerifyApiMiddleware from "../app/Http/Middlewares/JwtVerifyApiMiddleware.js";

const router = Router();

// Rotas de usuários (com middleware JWT)
router.use("/api/users", CorsMiddleware, JwtVerifyApiMiddleware, apiUser);

// Rotas de produtos (sem JWT, para testes)
router.use("/api/products", CorsMiddleware, apiProduct);

// Rotas de views (EJS)
router.use("/", web);

// Página inicial (exemplo simples)
router.get("/", (req, res) => {
  res.render("index", { title: "CRUD de Produtos" });
});

export default router;

