import { Link } from "react-router-dom";

export default function Sidebar ({page}) {
    return (
        <>
            {/* Sidebar */}
      <aside className="hidden md:flex md:w-64 bg-white shadow flex-col">
        <div className="p-6 text-xl font-bold border-b">
          Analytics
        </div>

        <nav className="flex-1 p-4 space-y-2">
        <Link to="/dashboard">
          <button className={`w-full text-left px-4 py-2 rounded-lg ${ page === "dashboard" && 'bg-gray-900 text-white'}`}>
            Dashboard
          </button>
        </Link>
        <Link to="/reports">
          <button className={`w-full text-left px-4 py-2 rounded-lg ${ page === "reports" && 'bg-gray-900 text-white'}`}>
            Reports
          </button>
        </Link>
        <Link to="/users">
          <button className={`w-full text-left px-4 py-2 rounded-lg ${ page === "users" && 'bg-gray-900 text-white'}`}>
            Users
          </button>
        </Link>
          <Link to="/settings">
          <button className={`w-full text-left px-4 py-2 rounded-lg ${ page === "settings" && 'bg-gray-900 text-white'}`}>
            Settings
          </button>
          </Link>
        </nav>

        <div className="p-4 border-t text-sm text-gray-500">
          © 2026
        </div>
      </aside>
        </>
    );
}