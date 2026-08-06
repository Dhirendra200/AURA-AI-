import { NavLink } from "react-router-dom";
import clsx from "clsx";

const NavItem = ({
  item,
}) => {
  const Icon = item.icon;

  return (
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        clsx(
          "group flex items-center gap-3 rounded-xl px-4 py-3 transition-all duration-300",
          isActive
            ? "bg-indigo-600 text-white"
            : "text-gray-400 hover:bg-[#1B2436] hover:text-white",
        )
      }
    >
      <Icon size={20} />

      <span className="font-medium">
        {item.title}
      </span>
    </NavLink>
  );
};

export default NavItem;