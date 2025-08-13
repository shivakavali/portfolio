import { Link, useLocation } from "react-router-dom";
import { navigation } from "../data/navigation";

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="fixed top-6 right-6 z-50 bg-gray-900/40 backdrop-blur-md px-5 py-2 rounded-full shadow-lg border border-gray-800">
      <ul className="flex space-x-6">
        {navigation.map((item) => (
          <li key={item.path}>
            <Link
              to={item.path}
              className={`transition-colors ${
                location.pathname === item.path
                  ? "text-white font-semibold"
                  : "text-gray-300 hover:text-white"
              }`}
            >
              {item.name}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
