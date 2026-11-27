import { Trash, SquarePen } from "lucide-react";

const Transactions = ({
  transactions,
  onDeleteTransaction,
  onEditTransaction,
}) => {
  return (
    <div>
      <section className="p-6 ">
        <h1 className="text-xl text-white font-bold"> Recent Transactions</h1>

        <div className="overflow-x-auto">
          <div className=" min-w-[600px] mt-5 bg-gray-900 border border-gray-700  rounded-2xl p-5 ">
            <div className="  grid grid-cols-[1fr_1fr_1.5fr_1.7fr_1fr] items-center gap-4 mb-5 ">
              <div className="text-gray-400 text-sm font-bold">Title</div>
              <div className="text-gray-400 text-sm font-bold">Category</div>
              <div className="text-gray-400 text-sm font-bold">Date</div>
              <div className="text-gray-400 text-sm font-bold">Amount</div>
              <div className="text-gray-400 text-sm font-bold">Action</div>
            </div>

            {transactions.length > 0 ? (
              transactions.map((transaction) => {
                return (
                  <div
                    key={transaction.id}
                    className="grid grid-cols-[1fr_1fr_1.5fr_1.5fr_1.5fr] items-center gap-4 border-t border-gray-700  py-5 hover:bg-gray-800  transition-colors duration-300 "
                  >
                    <div className=" text-white font-medium">
                      {transaction.title}
                    </div>
                    <div className=" text-gray-400 ">
                      {transaction.category}
                    </div>
                    <div className=" text-gray-400 "> {transaction.date} </div>
                    <div
                      className={
                        transaction.type === "income"
                          ? "  text-green-400 font-semibold"
                          : "  text-red-400 font-semibold"
                      }
                    >
                      {transaction.type === "income" ? "+" : "-"}$
                      {transaction.amount}
                    </div>
                    <div className="flex gap-1">
                      <button
                        onClick={() => {
                          onDeleteTransaction(transaction.id);
                        }}
                        className="flex gap-1  bg-red-600 px-2 py-1 text-sm font-bold cursor-pointer outline-none rounded active:scale-97 transition-all duration-100"
                      >
                        Delete
                        <Trash size={20} />
                      </button>
                      <button
                        onClick={() => {
                          onEditTransaction(transaction);
                        }}
                        className="flex gap-1  bg-blue-600 px-2 py-1 text-sm font-bold cursor-pointer outline-none rounded active:scale-97 transition-all duration-100"
                      >
                        Edit
                        <SquarePen size={20} />
                      </button>
                    </div>
                  </div>
                );
              })
            ) : (
              <div>No transactions found.</div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Transactions;
