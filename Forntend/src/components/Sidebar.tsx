import { NavLink } from 'react-router-dom';

const linkBase =
  'block px-4 py-3 rounded-xl transition transform duration-150 ease-in-out';

const activeClass =
  'bg-blue-100 text-blue-700 font-medium shadow-sm scale-95';

const inactiveClass =
  'bg-transparent text-gray-700 hover:bg-gray-100 hover:text-gray-900';

export default function Sidebar() {
  return (
    <aside className="w-64 bg-white shadow-lg p-6 hidden md:block">
      <h1 className="text-2xl font-bold text-blue-600 mb-10">IT Request</h1>

      <nav className="space-y-3">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/equipments"
          className={({ isActive }) =>
            `${linkBase} ${isActive ? activeClass : inactiveClass}`
          }
        >
          Equipments
        </NavLink>

        <button
          onClick={() => {
            localStorage.clear();
            window.location.href = '/';
          }}
          className="w-full text-left px-4 py-3 rounded-xl hover:bg-red-100 text-red-500 transition transform active:scale-95"
        >
          Logout
        </button>
      </nav>
    </aside>
  );
}
