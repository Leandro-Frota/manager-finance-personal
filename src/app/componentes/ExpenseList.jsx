import { formatCurrency, formatDate } from "@/utils/formatters";

export function ExpenseList({ expenses, onDeleteExpense }) {
  if (expenses.length === 0) {
    return null;
  }
  

  return (
    <ul>
      {expenses.map((expense, index) => (
        <li key={expense.id || index}>
          {expense.description} - {expense.category} -{" "}
          {formatCurrency(expense.amount)} - {formatDate(expense.date)}
          <button onClick={() => onDeleteExpense(expense.id)}>Delete</button>
        </li>
      ))}
    </ul>
  );
}
