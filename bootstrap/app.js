import express from "express";
import fileUpload from "express-fileupload";
import cookieParser from "cookie-parser";
import ejsMate from "ejs-mate";
import path from "path";
import chalk from "chalk";

import routes from "../routes/routes.js";

const app = express();

// 🔧 Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(fileUpload());

// 🔧 View Engine (EJS)
app.engine("ejs", ejsMate);
app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "resources/views"));

// 🔧 Arquivos estáticos (js/css)
app.use(express.static(path.join(process.cwd(), "resources/public")));

// 🔧 Rotas
app.use("/", routes);

// 🔧 Rota 404 padrão
app.use((req, res) => {
  res.status(404).json({ error: "Not found" });
});

// 🔧 Exporta app
export default app;
