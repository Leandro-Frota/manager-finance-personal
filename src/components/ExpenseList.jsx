import { formatCurrency, formatDate } from "@/utils/formatters";

export function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return <p>Nenhuma despesa registrada.</p>;
  }

  return (
    <ul>
      {expenses.map((expense) => (
        <li key={expense.id}>
          {expense.description} - {expense.category} -{" "}
          {formatCurrency(expense.amount)} - {formatDate(expense.date)}
          <button
            className="bg-red-500 text-white px-4 py-2 rounded cursor-pointer"
            type="button"
            onClick={() => onDeleteExpense(expense.id)}
          >
            Excluir
          </button>
        </li>
      ))}
    </ul>
  );
}
