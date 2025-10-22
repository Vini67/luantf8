import { useEffect, useState } from "react";
import ProductCreateForm from "./ProductCreateForm.jsx";

const productListApi = async () => {
    try {
        const resp = await fetch("/api/products");
        if (!resp.ok) return "error";
        return await resp.json();
    } catch {
        return "error";
    }
};

export default function ProductsTwoCols() {
    const [data, setData] = useState(undefined);

    useEffect(() => {
        (async () => {
            const resp = await productListApi();
            setData(resp);
        })();
    }, []);

    const handleDelete = async (id) => {
        const resp = await fetch(`/api/products/${id}`, { method: "DELETE" });
        if (!resp.ok) return alert("Erro ao excluir");
        setData((prev) => ({ ...prev, rows: prev.rows.filter(p => p.id !== id) }));
    };

    const refreshProducts = async () => {
        const resp = await productListApi();
        setData(resp);
    };

    if (!data) return <div>Carregando produtos...</div>;
    if (data === "error") return <div>Erro na API.</div>;
    if (!Array.isArray(data.rows)) return <div>Erro inesperado na API.</div>;

    return (
        <div className="row g-4">
            <ProductCreateForm onCreate={refreshProducts} />
            <div className="col-12 col-lg-8">
                {data.rows.length === 0 ? (
                    <div className="alert alert-warning">Nenhum produto encontrado.</div>
                ) : (
                    <div className="row row-cols-1 row-cols-md-2 g-4">
                        {data.rows.map((p) => (
                            <div key={p.id} className="col">
                                <div className="card h-100 border-0 shadow-sm rounded-4">
                                    <div className="card-body d-flex flex-column">
                                        <div className="d-flex justify-content-between align-items-start mb-2">
                                            <h6>{p.name}</h6>
                                            <span className="badge text-bg-light border">
                                                {(p.price_times_thousand/1000).toLocaleString("pt-BR", {style:"currency", currency:"BRL"})}
                                            </span>
                                        </div>
                                        <p className="text-muted small mt-2 mb-0">
                                            Cadastrado em {new Date(p.created_at).toLocaleDateString("pt-BR")}
                                        </p>
                                    </div>
                                    <div className="card-footer bg-white border-0 pt-0">
                                        <div className="d-flex justify-content-between align-items-center">
                                            <span className="badge rounded-pill text-bg-primary">#{p.id}</span>
                                            <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p.id)}>Excluir</button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
