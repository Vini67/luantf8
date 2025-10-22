import ProductModel from '../../../Models/ProductModel.js';

export default async function ListProductController(req, res) {
    try {
        const products = await ProductModel.findAndCountAll({
            order: [['id', 'ASC']],
            limit: 100
        });

        return res.json(products);
    } catch (err) {
        console.error("Erro ao listar produtos:", err);
        return res.status(500).json({ error: "Erro interno no servidor" });
    }
}
