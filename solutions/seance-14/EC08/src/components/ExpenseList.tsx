
import type { Expense } from "../App";

function ExpenseList(props: {expenses : Expense[], onDelete: (id: number) => void}){

    
    return(
        <ul>
            {props.expenses.map((depense)=> (
                <li key={depense.id}>{depense.label} - {depense.amount} - {depense.category}
                <button onClick={()=> props.onDelete(depense.id)}>Supprimer</button>
                </li>
            ))}
        </ul>

    )
}

export default ExpenseList;
