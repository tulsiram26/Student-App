import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const { pathname } = useLocation();

  const nav = (path, label) => (
    <Link
      to={path}
      className={`block px-4 py-2 rounded-lg ${
        pathname === path
          ? "bg-blue-100 text-blue-600 font-medium"
          : "text-gray-600 hover:bg-gray-100"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <div className="w-64 bg-white border-r p-5">

      <h1 className="text-lg font-semibold mb-8">Student App</h1>

      <div className="space-y-2">
        {nav("/", "Dashboard")}
        {nav("/students", "Students")}
        {nav("/courses", "Courses")}
        {nav("/settings", "Settings")}
      </div>

    </div>
  );
}

export default Sidebar;