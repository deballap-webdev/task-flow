import type { ReactElement } from "react";
import { LuCircleCheck, LuCircleDashed, LuListTodo } from "react-icons/lu";
import { NavLink, useLocation } from "react-router";

type Status = "All tasks" | "Pending" | "Completed";

type PropsType = {
  status: Status;
  count: number;
  to: string;
  onClick: () => void;
};

type Icons = Record<Status, ReactElement>;

const SidebarNavLink = ({
  status,
  count,
  to,
  onClick,
}: PropsType): ReactElement => {
  const location = useLocation();

  const icons: Icons = {
    "All tasks": <LuListTodo />,
    Completed: <LuCircleCheck />,
    Pending: <LuCircleDashed />,
  };

  const content = (
    <NavLink
      onClick={onClick}
      to={{ pathname: to, search: location.search }}
      className={({ isActive }) =>
        `flex items-center w-45 gap-2 justify-between ${isActive ? "active" : "inactive"} px-3 py-2 rounded-xl focus:outline-1 focus:outline-primary  `
      }
    >
      <div className="flex items-center gap-2">
        {icons[status]}
        <p className="text-[0.8rem]">{status}</p>
      </div>
      <div className="number px-3 rounded-[10px] ">{count}</div>
    </NavLink>
  );

  return content;
};

export default SidebarNavLink;
