import { LuCalendarDays } from "react-icons/lu";
import { type TaskItemType } from "../context/TaskProvider";
import { format } from "date-fns";
import PriorityBadge from "./ui/PriorityBadge";
import EditButton from "./ui/EditButton";
import DeleteButton from "./ui/DeleteButton";
import EditTask from "./modals/EditTask";
import useTask from "../hooks/useTask";
import { useState } from "react";
import FullTaskItem from "./modals/FullTaskItem";

type PropsType = {
  task: TaskItemType;
};

const TaskItem = ({ task }: PropsType) => {
  const { dispatch, REDUCER_ACTION } = useTask();

  const onDelete = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.stopPropagation();
    dispatch({ type: REDUCER_ACTION.DELETE, payload: { id: task.id } });
  };

  const onEdit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    e.stopPropagation();
    setIsEditTaskOpen(true);
  };

  const onToggle = () =>
    dispatch({ type: REDUCER_ACTION.TGSTATUS, payload: { id: task.id } });

  const isChecked = task.status === "pending" ? false : true;

  const date: string = format(task.timeStamp, "MMM d, yyyy");

  const [isEditTaskOpen, setIsEditTaskOpen] = useState(false);
  const [isFullItemOpen, setIsFullItemOpen] = useState(false);

  const titleAndDesc = (
    <>
      <h3
        className={` font-bold ${isChecked ? "text-text-secondary decoration-1 line-through" : "text-text-primary"} line-clamp-2 `}
      >
        {task.title}
      </h3>
      {task.description?.length !== 0 && (
        <p className="text-text-secondary text-[0.9rem]  line-clamp-2">
          {task.description}
        </p>
      )}
    </>
  );

  const dateAndPriority = (
    <span className="flex gap-3 mt-3">
      <PriorityBadge priority={task.priority} />
      <span className="flex items-center gap-1 text-text-muted text-[0.8rem]">
        <LuCalendarDays />
        <p>{date}</p>
      </span>
    </span>
  );

  const taskActions = (
    <span className="flex gap-0.5">
      <EditButton onClick={onEdit} />
      <DeleteButton onClick={onDelete} />
    </span>
  );

  return (
    <>
      <li
        className="flex gap-3 justify-between bg-bg-surface shadow-sm border border-border-default rounded-xl hover:shadow-md hover:cursor-pointer hover:brightness-[97.5%] index p-6 focus:outline-1 focus:outline-primary"
        tabIndex={0}
        onClick={() => setIsFullItemOpen(true)}
        onKeyDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          if (e.key === "Enter" || e.code === "Space") setIsFullItemOpen(true);
        }}
      >
        <span className="flex gap-3">
          <input
            type="checkbox"
            checked={isChecked}
            className="border-none w-8 h-8"
            onChange={onToggle}

            onClick={(e) => e.stopPropagation()}
          />
          <span>
            {titleAndDesc}
            {dateAndPriority}
          </span>
        </span>

        {taskActions}
      </li>
      {isEditTaskOpen && (
        <EditTask task={task} setIsEditTaskOpen={setIsEditTaskOpen} />
      )}

      {isFullItemOpen && (
        <FullTaskItem
          task={task}
          setIsEditOpen={setIsEditTaskOpen}
          setIsFullItemOpen={setIsFullItemOpen}
        />
      )}
    </>
  );
};

export default TaskItem;
