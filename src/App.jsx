import { useState, useEffect } from "react";
import Sidebar from "./components/Sidebar";
import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import Transactions from "./components/Transactions";
import AddTransaction from "./components/AddTransaction";

const App = () => {
  const [transactions, setTransactions] = useState(() => {
    const storedTransactions = localStorage.getItem("transactions");
    return storedTransactions ? JSON.parse(storedTransactions) : [];
  });

  const [editTransaction, setEditTransaction] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const handleAddTransaction = (newTransaction) => {
    setTransactions((previousTransactions) => [
      ...previousTransactions,
      newTransaction,
    ]);
  };

  const handleUpdateTransaction = (updatedTransaction) => {
    setTransactions((previousTransactions) => {
      return previousTransactions.map((transaction) => {
        return transaction.id === updatedTransaction.id
          ? updatedTransaction
          : transaction;
      });
    });
    setEditTransaction(null);
  };

  const handleDeleteTransaction = (id) => {
    setTransactions((previousTransactions) => {
      return previousTransactions.filter((transaction) => {
        return transaction.id !== id;
      });
    });
  };

  const handleEditTransaction = (transaction) => {
    setEditTransaction(transaction);
  };

  const incomeTransactions = transactions.filter(
    (transactions) => transactions.type === "income",
  );

  const totalIncome = incomeTransactions.reduce((total, transaction) => {
    return total + Number(transaction.amount);
  }, 0);

  const expenseTransactions = transactions.filter(
    (transactions) => transactions.type === "expense",
  );

  const totalExpenses = expenseTransactions.reduce((total, transactions) => {
    return total + Number(transactions.amount);
  }, 0);

  const totalBalance = totalIncome - totalExpenses;

  const filteredTransactions = transactions.filter((transaction) => {
    return transaction.title.toLowerCase().includes(searchTerm.toLowerCase());
  });

  return (
    <div className=" flex min-h-screen w-full bg-black text-white">
      <Sidebar />
      <div className="flex min-w-0 flex-1 flex-col ml-16 lg:ml-64 overflow-y-auto ">
        <Navbar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
        <SummaryCards
          income={totalIncome}
          expense={totalExpenses}
          balance={totalBalance}
        />
        <AddTransaction
          onAddTransaction={handleAddTransaction}
          editTransaction={editTransaction}
          onUpdateTransaction={handleUpdateTransaction}
        />
        <Transactions
          transactions={filteredTransactions}
          onDeleteTransaction={handleDeleteTransaction}
          onEditTransaction={handleEditTransaction}
        />
      </div>
    </div>
  );
};

export default App;
