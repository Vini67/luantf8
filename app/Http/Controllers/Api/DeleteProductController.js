import ProductModel from '../../../Models/ProductModel.js';

export default async function DeleteProductController(req, res) {
    try {
        const { id } = req.params;

        const product = await ProductModel.findByPk(id);
        if (!product) return res.status(404).json({ error: "Produto não encontrado" });

        await product.destroy();
        return res.json({ message: "Produto excluído com sucesso" });
    } catch (err) {
        console.error("Erro ao excluir produto:", err);
        return res.status(500).json({ error: "Erro interno no servidor" });
    }
}
