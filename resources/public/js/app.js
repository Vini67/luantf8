import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";

// ================= ProductCreateForm =================
function ProductCreateForm({ onProductCreated }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const parsePriceToThousand = (txt) => {
        const normalized = txt.replace(",", ".").replace(/[^0-9.]/g, "");
        const n = Number(normalized);
        if (Number.isNaN(n)) return null;
        return Math.round(n * 1000);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const priceTimesThousand = parsePriceToThousand(price);
        if (!name || !priceTimesThousand) return alert("Nome ou preço inválido!");

        try {
            const resp = await fetch("/api/products", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, price_times_thousand: priceTimesThousand })
            });

            if (!resp.ok) throw new Error("Erro ao criar produto");
            setName("");
            setPrice("");
            onProductCreated();
        } catch (err) {
            console.error(err);
            alert("Erro ao criar produto");
        }
    };

    return (
        <div className="col-12 col-lg-4">
            <div className="card shadow-sm rounded-4 h-100 p-3">
                <h5>Cadastrar produto</h5>
                <form onSubmit={handleSubmit} className="vstack gap-2">
                    <input
                        placeholder="Nome"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="form-control"
                    />
                    <input
                        placeholder="Preço"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="form-control"
                    />
                    <button type="submit" className="btn btn-primary">
                        Cadastrar
                    </button>
                </form>
            </div>
        </div>
    );
}

// ================= ProductsTwoCols =================
function ProductsTwoCols() {
    const [data, setData] = useState(undefined);

    const fetchProducts = async () => {
        try {
            const resp = await fetch("/api/products");
            const json = await resp.json();
            setData(json);
        } catch (err) {
            console.error(err);
            setData("error");
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id) => {
        try {
            const resp = await fetch(`/api/products/${id}`, { method: "DELETE" });
            if (!resp.ok) throw new Error("Erro ao excluir produto");
            setData({ ...data, rows: data.rows.filter((p) => p.id !== id) });
        } catch (err) {
            console.error(err);
            alert("Erro ao excluir produto");
        }
    };

    const formatPrice = (pt) => (pt / 1000).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    if (!data) return <div>Carregando produtos...</div>;
    if (data === "error") return <div>Erro na API.</div>;

    return (
        <div className="row g-4">
            <ProductCreateForm onProductCreated={fetchProducts} />
            <div className="col-12 col-lg-8">
                {data.rows.length === 0 ? (
                    <div className="alert alert-warning">Nenhum produto encontrado.</div>
                ) : (
                    <div className="row row-cols-1 row-cols-md-2 g-4">
                        {data.rows.map((p) => (
                            <div key={p.id} className="col">
                                <div className="card shadow-sm rounded-4 h-100 p-2">
                                    <div className="d-flex justify-content-between">
                                        <strong>{p.name}</strong>
                                        <span>{formatPrice(p.price_times_thousand)}</span>
                                    </div>
                                    <button
                                        className="btn btn-sm btn-outline-danger mt-2"
                                        onClick={() => handleDelete(p.id)}
                                    >
                                        Excluir
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}

// ================= Render =================
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<ProductsTwoCols />);
