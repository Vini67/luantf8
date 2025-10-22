import express from "express";
import path from "path";
import chalk from "chalk";

import "./bootstrap/app.js";
import routes from "./routes/routes.js";
import initRelations from "./config/sequelize_relations.js";
import sequelize from "./config/sequelize.js";
import ProductModel from "./app/Models/ProductModel.js";

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(process.cwd(), "resources/views"));
app.use(express.static(path.join(process.cwd(), "resources/public")));
app.use(express.json());

// Rotas principais
app.use("/", routes);

// Inicializar relações do Sequelize
initRelations();

const nodePort = 3000;

app.listen(nodePort, async () => {
  console.log(chalk.green(`Servidor rodando: http://localhost:${nodePort}`));
  console.log(chalk.yellow(`Swagger docs: http://localhost:${nodePort}/docs`));

  try {
    await sequelize.authenticate();
    console.log("✅ Conectado ao banco de dados!");

    await ProductModel.sync({ alter: true });
    console.log("✅ Tabela 'products' verificada/criada!");
  } catch (err) {
    console.error("❌ Erro ao conectar ao banco:", err);
  }
});




