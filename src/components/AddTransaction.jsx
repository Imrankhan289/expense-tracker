import { useState, useEffect } from "react";

const AddTransaction = ({
  onAddTransaction,
  editTransaction,
  onUpdateTransaction,
}) => {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    if (editTransaction) {
      setTitle(editTransaction.title);
      setAmount(editTransaction.amount);
      setType(editTransaction.type);
      setCategory(editTransaction.category);
      setDate(editTransaction.date);
    }
  }, [editTransaction]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      title === "" ||
      amount === "" ||
      type === "" ||
      category === "" ||
      date === ""
    ) {
      return alert("Please select title, amount, type, category, date");
    }

    const entryDetails = {
      id: editTransaction ? editTransaction.id : Date.now(),
      title,
      amount,
      type,
      category,
      date,
    };

    editTransaction
      ? onUpdateTransaction(entryDetails)
      : onAddTransaction(entryDetails);

    setTitle("");
    setAmount("");
    setType("");
    setCategory("");
    setDate("");
  };

  return (
    <div className="p-6">
      <div className="bg-gray-900 border border-gray-700 rounded-2xl p-6">
        <h3 className="text-xl text-white font-bold">Add New Transaction</h3>
        <p className="text-sm text-gray-400 mt-1">
          Add your income or expense details below.
        </p>
        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6"
          onSubmit={(e) => {
            handleSubmit(e);
          }}
        >
          <input
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-blue-600 transition-colors"
            type="text"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
            }}
            placeholder="Enter transaction title"
          />

          <input
            className="w-full bg-gray-800 border border-gray-700  rounded-xl px-4 py-3 text-white placeholder-gray-400 outline-none focus:border-blue-600 transition-colors "
            type="number"
            value={amount}
            min="0"
            onChange={(e) => {
              setAmount(e.target.value);
            }}
            placeholder="Enter amount"
          />

          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3  text-white outline-none  "
            value={type}
            onChange={(e) => {
              setType(e.target.value);
            }}
          >
            <option value="">Select type</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>

          <select
            className="w-full bg-gray-800 border border-gray-700 rounded-xl px-4 py-3 text-white outline-none"
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
            }}
          >
            <option value="">Select category</option>
            <option value="food">Food</option>
            <option value="shopping">Shopping</option>
            <option value="salary">Salary</option>
            <option value="entertainment">Entertainment</option>
            <option value="utilities">Utilities</option>
            <option value="other">Other</option>
          </select>

          <input
            className="w-full bg-gray-800 border border-gray-700  px-4 py-3 rounded-xl text-white focus:border-blue-600 transition-colors outline-none"
            type="date"
            value={date}
            onChange={(e) => {
              setDate(e.target.value);
            }}
          />

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl py-3 cursor-pointer active:scale-[0.97] transition-all duration-300 md:col-span-2"
          >
            {editTransaction ? " Update Transaction" : "Add Transaction"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTransaction;
