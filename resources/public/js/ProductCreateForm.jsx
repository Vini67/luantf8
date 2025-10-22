import { useState } from "react";

export default function ProductCreateForm({ onCreate }) {
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");

    const parsePriceToThousand = (txt) => {
        const n = Number(txt.replace(",", "."));
        return isNaN(n) ? null : Math.round(n*1000);
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        const priceInt = parsePriceToThousand(price);
        if (priceInt === null) return alert("Preço inválido");

        const resp = await fetch("/api/products", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, price_times_thousand: priceInt }),
        });
        if (!resp.ok) return alert("Erro ao criar produto");
        await resp.json();

        if (onCreate) onCreate();
        setName(""); setPrice("");
    };

    return (
        <div className="col-12 col-lg-4">
            <div className="card border-0 shadow-sm rounded-4 h-100">
                <div className="card-body">
                    <h5>Cadastrar produto</h5>
                    <form onSubmit={onSubmit} className="vstack gap-3">
                        <input className="form-control" placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
                        <input className="form-control" placeholder="Preço" value={price} onChange={e => setPrice(e.target.value)} />
                        <button className="btn btn-primary">Cadastrar</button>
                    </form>
                </div>
            </div>
        </div>
    );
}
