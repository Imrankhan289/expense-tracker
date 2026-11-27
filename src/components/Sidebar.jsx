import {
  LayoutDashboard,
  ArrowLeftRight,
  Tags,
  ChartNoAxesCombined,
  Settings,
  LogOut,
} from "lucide-react";

const Sidebar = () => {
  return (
    <div className="w-16 lg:w-64 shrink-0 h-screen fixed left-0 top-0 bg-gray-900 text-white p-2 lg:p-5  flex flex-col border-r border-gray-700 ">
      <h2 className=" text-2xl font-bold mb-10  ">
        <span className="hidden lg:inline">
          Expense<span className="text-blue-600   ">Tracker</span>
        </span>
        <span className="lg:hidden flex justify-center mt-4 ">
          E<span className="text-blue-600">T</span>{" "}
        </span>
      </h2>

      <ul className="space-y-2">
        <li className="px-3 py-2 rounded-lg hover:bg-gray-700 transition-all cursor-pointer duration-200 bg-blue-600 font-medium flex gap-3 items-center ">
          <LayoutDashboard size={20} />
          <span className="hidden lg:inline">Dashboard</span>
        </li>
        <li className="px-3 py-2 rounded-lg hover:bg-gray-700 transition-all cursor-pointer duration-200 text-gray-300 hover:text-white flex gap-3 items-center">
          <ArrowLeftRight size={20} />
          <span className="hidden lg:inline">Transactions</span>
        </li>
        <li className="px-3 py-2 rounded-lg hover:bg-gray-700 transition-all cursor-pointer duration-200 text-gray-300 hover:text-white flex gap-3 items-center">
          <Tags size={20} />
          <span className="hidden lg:inline">Categories</span>
        </li>
        <li className="px-3 py-2 rounded-lg hover:bg-gray-700 transition-all cursor-pointer duration-200 text-gray-300 hover:text-white flex gap-3 items-center">
          <ChartNoAxesCombined size={20} />
          <span className="hidden lg:inline">Reports</span>
        </li>
        <li className="px-3 py-2 rounded-lg hover:bg-gray-700 transition-all cursor-pointer duration-200 text-gray-300 hover:text-white flex gap-3 items-center">
          <Settings size={20} />
          <span className="hidden lg:inline">Settings</span>
        </li>
      </ul>
      <div className=" flex items-center gap-3 mt-auto border-t border-gray-600 pt-5">
        <div className="w-10 h-10 bg-blue-600 rounded-full font-bold flex justify-center items-center">
          IK
        </div>
        <div className="hidden lg:block">
          <h3 className="text-white font-semibold text-sm">Imran khan</h3>
          <p className="text-gray-400 text-xs"> Full Stack Developer</p>
        </div>
      </div>
      <button className=" flex items-center gap-3 mt-4 px-3 py-2 rounded-lg bg-blue-600 font-semibold text-white   hover:bg-blue-700  transition-all duration-200   cursor-pointer active:scale-97  ">
        <LogOut size={20} />
        <span className="hidden lg:block">Logout</span>
      </button>
    </div>
  );
};

export default Sidebar;
