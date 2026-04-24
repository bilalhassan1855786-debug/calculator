'use client'

import { Expense } from '../app/page'

type Props = {
  expenses: Expense[]
  onDelete: (id: string) => void
}

export default function ExpenseList({ expenses, onDelete }: Props) {
  if (expenses.length === 0) {
    return <p className="text-center text-gray-500">No expenses yet.</p>
  }

  return (
    <div className="space-y-4">
      {expenses.map((e) => (
        <div
          key={e.id}
          className="bg-white p-4 rounded-xl shadow flex justify-between"
        >
          <div>
            <p className="font-semibold">{e.title}</p>
            <p>${e.amount}</p>
          </div>

          <button
            onClick={() => onDelete(e.id)}
            className="text-red-500 font-bold"
          >
            ✕
          </button>
        </div>
      ))}
    </div>
  )
}
