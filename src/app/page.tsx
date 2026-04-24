'use client'

import { useEffect, useState } from 'react'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'

export type Expense = {
  id: string
  title: string
  amount: number
}

export default function Home() {
  const [expenses, setExpenses] = useState<Expense[]>([])

  useEffect(() => {
    const saved = localStorage.getItem('expenses')
    if (saved) setExpenses(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  const addExpense = (title: string, amount: number) => {
    const newExpense: Expense = {
      id: Date.now().toString(),
      title,
      amount,
    }
    setExpenses([newExpense, ...expenses])
  }

  const deleteExpense = (id: string) => {
    setExpenses(expenses.filter((e) => e.id !== id))
  }

  const total = expenses.reduce((sum, e) => sum + e.amount, 0)

  return (
    <main className="min-h-screen bg-gray-100 p-6 flex justify-center">
      <div className="w-full max-w-3xl">
        <h1 className="text-4xl font-bold text-center mb-4">
          Expense Tracker
        </h1>

        <div className="bg-black text-white p-4 rounded-xl mb-6 text-center text-xl">
          Total: ${total}
        </div>

        <ExpenseForm onAdd={addExpense} />
        <ExpenseList expenses={expenses} onDelete={deleteExpense} />
      </div>
    </main>
  )
}