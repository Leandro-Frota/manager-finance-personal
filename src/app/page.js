"use client";
import { useState } from "react";
import { ExpenseForm } from "./componentes/ExpenseForm";
import { ExpenseList } from "./componentes/ExpenseList";
import { formatCurrency } from "@/utils/formatters";

export default function Home() {
  const [expenses, setExpenses] = useState([]);

  const handleAddExpense = (expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  };

  const handleDeleteExpense = (expenseId) => {
    setExpenses((prevExpenses) =>
      prevExpenses.filter((expense) => expense.id !== expenseId),
    );
  };
  const valueTotal = expenses.reduce(
    (total, expense) => total + parseFloat(expense.amount),
    0,
  );
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-12">
      <h1>Gestor Financeiro</h1>
      <ExpenseForm onAddExpense={handleAddExpense} />
      <p className="text-center">
        Total de despesas:{" "}
        {formatCurrency(valueTotal)}
      </p>
      <ExpenseList expenses={expenses} onDeleteExpense={handleDeleteExpense} />
    </main>
  );
}
