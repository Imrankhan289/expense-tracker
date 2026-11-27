import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

const SummaryCards = ({ income, expense, balance }) => {
  return (
    <div>
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-5 p-6 ">
        <div className="flex justify-between  text-blue-400  bg-gray-900 border border-gray-700 rounded-2xl p-5 shadow-lg hover:border-blue-500 hover:-translate-y-1 transition-all  duration-300 ">
          <div>
            <h3 className="text-gray-400 text-sm font-medium">Total Balance</h3>
            <p className="text-2xl font-bold text-white mt-2">
              ${balance.toLocaleString()}
            </p>
            <p className="text-green-400 text-xs mt-2">
              +12.5% from last month
            </p>
          </div>
          <div className="bg-blue-500/20 flex items-center justify-center rounded-full p-3 h-14 w-14">
            <Wallet />
          </div>
        </div>

        <div className="flex justify-between text-green-400  bg-gray-900 border border-gray-700  rounded-2xl p-5 shadow-lg hover:border-green-500 hover:-translate-y-1 transition-all duration-300 ">
          <div>
            <h3 className="text-gray-400 text-sm  font-medium">Total Income</h3>
            <p className="text-2xl font-bold text-green-400 mt-2">
              ${income.toLocaleString()}
            </p>
            <p className="text-green-400 text-xs mt-2">+8.2% from last month</p>
          </div>
          <div className="h-14 w-14 bg-green-500/20 flex items-center justify-center rounded-full">
            <TrendingUp size={24} />
          </div>
        </div>

        <div className=" flex justify-between bg-gray-900 border text-red-400 border-gray-700 p-5 rounded-2xl shadow-lg hover:border-red-500 hover:-translate-y-1 transition-all duration-300 ">
          <div>
            <h3 className="text-gray-400 text-sm font-medium">
              Total Expenses
            </h3>
            <p className="text-red-400 text-2xl font-bold mt-2 ">
              ${expense.toLocaleString()}
            </p>
            <p className="text-red-400 text-xs mt-2">+4.3% from last month</p>
          </div>
          <div className="h-14 w-14 bg-red-500/20 flex items-center justify-center rounded-full">
            <TrendingDown size={24} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default SummaryCards;
