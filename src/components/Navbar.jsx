import { Search } from "lucide-react";

const Navbar = ({ searchTerm, setSearchTerm }) => {
  return (
    <header className="flex  flex-col lg:flex-row justify-between items-stretch gap-4 lg:items-center p-6">
      <div>
        <h3 className="text-2xl text-white font-bold">Dashboard</h3>

        <p className="text-sm text-gray-400 mt-1">
          Welcome back! Here's your financial overview.
        </p>
      </div>
      <div className="flex items-center gap-4 w-full lg:w-auto">
        <div className="relative flex-1  min-w-0 ">
          <Search
            className="  absolute top-1/2 left-3 -translate-y-1/2 text-gray-400 "
            size={20}
          />
          <input
            onChange={(e) => {
              setSearchTerm(e.target.value);
            }}
            className="w-full lg:w-72 pl-10 bg-gray-700 border border-gray-600 rounded-xl outline-none pr-4 py-2.5 text-white focus:border-blue-500 placeholder-gray-400 transition-all duration-200 "
            type="text"
            value={searchTerm}
            placeholder="Search transactions..."
          />
        </div>
        <div className="bg-blue-600 shrink-0 text-white w-10 h-10  rounded-full flex items-center justify-center font-bold">
          IK
        </div>
      </div>
    </header>
  );
};

export default Navbar;
