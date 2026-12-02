"use client";
import { useState } from "react";
import { ExpenseForm } from "./componentes/ExpenseForm";

export default function Home() {
  const [expenses, setExpenses] = useState([]);

  console.log("Expenses:", expenses);

  const handleAddExpense = (expense) => {
    setExpenses((prevExpenses) => [...prevExpenses, expense]);
  };
  return (
    <main className="flex min-h-screen flex-col items-center justify-between p-12">
      <h1>Gestor Financeiro</h1>
      <ExpenseForm onAddExpense={handleAddExpense} />
      <p className="text-center">
        Total de despesas:{" "}
        {expenses.reduce(
          (total, expense) => total + parseFloat(expense.amount),
          0,
        )}
      </p>
      <ul>
        {expenses.map((expense, index) => (
          <li key={expense.id || index}>
            {expense.description} - {expense.category} - R${expense.amount} -{" "}
            {expense.date}
          </li>
        ))}
      </ul>
    </main>
  );
}
