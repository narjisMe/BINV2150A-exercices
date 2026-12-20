import { useState } from "react";
import type { Expense } from "../App";

function ExpenseForm(props: {onAdd: (expense: Expense) => void}){

    const [label, setLabel] = useState("");
    const [amount, setAmount] = useState("");
    const [category, setCategory] = useState<Expense["category"]>("Alimentation");
    const [error, setError] = useState("");
    
    const handleAdd = () => {
        const montant = Number(amount.replace(",", "."));
        if (label === "" || montant <= 0 || isNaN(montant)) {
            setError("les informations entrees ne respectent pas le format");
            return;
        }
        props.onAdd({id: Date.now(), label: label, amount: montant, category: category});
        setError("");
        setAmount("");
        setLabel("");
        setCategory("Alimentation");
        console.log("depense ajoutee");
    };


    return(
        <>
        <input value={label} onChange={(e)=> setLabel(e.target.value)}/>
        <input value={amount} onChange={(e)=> setAmount(e.target.value)}/>
        <select value={category} onChange={(e)=> setCategory(e.target.value as Expense["category"])}>
            <option value="Alimentation">Alimentation</option>
            <option value="Transport">Transport</option>
            <option value="Loisirs">Loisirs</option>
        </select>
        <button onClick={handleAdd}>
        Ajouter
        </button>
        <p>{error}</p>
        </>
        
    )
}

export default ExpenseForm;