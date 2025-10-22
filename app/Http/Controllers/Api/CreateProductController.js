import ProductModel from '../../../../Models/ProductModel.js';

export default async function CreateProductController(req, res) {
  try {
    const { name, price } = req.body;

    // validação simples
    if (!name || !price) {
      return res.status(400).json({ error: "Nome e preço são obrigatórios." });
    }

    // Sequelize usa price_times_thousand, então convertemos
    const price_times_thousand = Math.round(price * 1000);

    const product = await ProductModel.create({
      name,
      price_times_thousand
    });

    return res.status(201).json({
      message: "Produto criado com sucesso!",
      product
    });
  } catch (err) {
    console.error("Erro ao criar produto:", err);
    return res.status(500).json({ error: "Erro interno no servidor" });
  }
}
