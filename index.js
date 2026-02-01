import React, { useState } from "react";

function App() {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [expenses, setExpenses] = useState([]);

  // Ajouter une dépense
  const addExpense = (e) => {
    e.preventDefault();
    if (title === "" || amount === "") return;

    setExpenses([
      ...expenses,
      { title: title, amount: Number(amount) }
    ]);

    setTitle("");
    setAmount("");
  };

  // Calcul du total
  const totalExpenses = expenses.reduce(
    (sum, expense) => sum + expense.amount,
    0
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>FinTrack AI</h1>
      <p>Application Web de Gestion Financière</p>

      {/* Formulaire */}
      <form onSubmit={addExpense}>
        <input
          type="text"
          placeholder="Nom de la dépense"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <input
          type="number"
          placeholder="Montant"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <br /><br />
        <button type="submit">Ajouter</button>
      </form>

      <hr />

      {/* Liste des dépenses */}
      <h3>Liste des dépenses</h3>
      <ul>
        {expenses.map((exp, index) => (
          <li key={index}>
            {exp.title} : {exp.amount} DT
          </li>
        ))}
      </ul>

      {/* Total */}
      <h3>Total : {totalExpenses} DT</h3>

      {/* Conseil IA */}
      <h3>Conseil IA</h3>
      <p>
        {totalExpenses > 500
          ? "Vos dépenses sont élevées. Essayez de réduire les achats non essentiels."
          : "Bonne gestion ! Continuez à surveiller vos dépenses."}
      </p>
    </div>
  );
}

export default App;
