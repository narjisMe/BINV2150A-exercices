
import { useState } from 'react';
import './App.css'
import Bonjour from './components/Bonjour'
import ExpenseForm from './components/ExpenseForm';
import ExpenseList from './components/ExpenseList';



export type Expense = {
  id: number;
  label: string;
  amount: number;
  category: "Alimentation" | "Transport" | "Loisirs";
};


function App() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [filtre, setFiltre] = useState("Toutes");

  const depensesAffichees = filtre === "Toutes"
  ? expenses
  : expenses.filter((depense) => depense.category === filtre);

  const addExpense= (expense : Expense)=>{
    setExpenses([...expenses, expense]);
  }

  const deleteExpense=(id: number) => {
    setExpenses(expenses.filter((expense)=> expense.id !== id));
  }

  const total = depensesAffichees.reduce((somme, depense) => somme + depense.amount, 0);

  return (
    <>
      <Bonjour prenom="Moumou" />
      <ExpenseForm onAdd={addExpense}/>
      <select value={filtre} onChange={(e)=> setFiltre(e.target.value)}>
            <option value="Toutes">Toutes</option>
            <option value="Alimentation">Alimentation</option>
            <option value="Transport">Transport</option>
            <option value="Loisirs">Loisirs</option>
        </select>
      <ExpenseList onDelete={deleteExpense} expenses={depensesAffichees} />
      <p>Total des dépenses : {total.toFixed(2)} € </p>
    </>

)
}

export default App
