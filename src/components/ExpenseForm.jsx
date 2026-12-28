"use client";

import { useState } from "react";

const CATEGORIAS = [
  "Alimentação",
  "Transporte",
  "Saúde",
  "Educação",
  "Lazer",
  "Outros",
];
export function ExpenseForm({ onAddExpense }) {
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORIAS[0]);
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!description.trim() || !date || Number(amount) <= 0) {
      alert("Por favor, preencha todos os campos obrigatórios.");
      return;
    }
    onAddExpense({
      id: Date.now().toString(),
      description: description.trim(),
      category: category,
      amount: Number(amount),
      date: date,
    });

    setDescription("");
    setCategory(CATEGORIAS[0]);
    setAmount("");
    setDate("");
  };
  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label htmlFor="description">Descrição</label>
        <input
          onChange={(e) => setDescription(e.target.value)}
          value={description}
          type="text"
          id="description"
          name="description"
        />
      </div>
      <div>
        <label htmlFor="category">Categoria</label>
        <select
          id="category"
          name="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          {CATEGORIAS.map((categoria) => (
            <option key={categoria} value={categoria}>
              {categoria}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="amount">Valor</label>
        <input
          onChange={(e) => setAmount(e.target.value)}
          value={amount}
          type="number"
          id="amount"
          name="amount"
          step="0.01"
        />
      </div>
      <div>
        <label htmlFor="date">Data</label>
        <input
          onChange={(e) => setDate(e.target.value)}
          value={date}
          type="date"
          id="date"
          name="date"
        />
      </div>
      <button className="" type="submit">
        Adicionar Despesa
      </button>
    </form>
  );
}
