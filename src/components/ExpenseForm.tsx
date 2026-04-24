'use client'

import { useState } from 'react'

type Props = {
  onAdd: (title: string, amount: number) => void
}

export default function ExpenseForm({ onAdd }: Props) {
  const [title, setTitle] = useState('')
  const [amount, setAmount] = useState('')

  const handleAdd = () => {
    if (!title || !amount) return
    onAdd(title, Number(amount))
    setTitle('')
    setAmount('')
  }

  return (
    <div className="bg-white p-4 rounded-xl shadow mb-6">
      <input
        type="text"
        placeholder="Expense title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full border p-2 rounded mb-3"
      />

      <button
        onClick={handleAdd}
        className="bg-black text-white px-4 py-2 rounded"
      >
        Add Expense
      </button>
    </div>
  )
}