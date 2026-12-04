import { type TaskItemType } from "../../context/TaskProvider";
import Xbutton from "../ui/Xbutton";
import useTask from "../../hooks/useTask";
import useEscapeModal from "../../hooks/useEscapeModal";
import useFocusTrap from "../../hooks/useFocusTrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import type { TaskSchemaType } from "../../models/TaskModel";
import TaskSchema from "../../models/TaskModel";
import TitleField from "../TitleField";

type Priority = "low" | "medium" | "high";

const priorityArray: Priority[] = ["low", "medium", "high"];

type PropsType = {
  setIsEditTaskOpen: (b: boolean) => void;
  task: TaskItemType;
};

const EditTask = ({ setIsEditTaskOpen, task }: PropsType) => {
  const { dispatch, REDUCER_ACTION } = useTask();
  useEscapeModal(true, setIsEditTaskOpen);
  const modalRef = useFocusTrap(true);

  const { control, register, handleSubmit } = useForm<TaskSchemaType>({
    resolver: zodResolver(TaskSchema),
    defaultValues: {
      title: task.title,
      description: task.description || "",
      priority: task.priority,
    },
  });

  const onSubmit: SubmitHandler<TaskSchemaType> = (data) => {
    const taskItem: TaskItemType = {
      ...task,
      ...data,
    };
    dispatch({ type: REDUCER_ACTION.EDIT, payload: taskItem });
    setIsEditTaskOpen(false);
  };

  const header = (
    <header className="flex justify-between">
      <div>
        <h2 className="font-bold text-text-primary text-[1.2rem]" id="editTask">
          Edit task
        </h2>
        <p className="text-[0.8rem] text-text-secondary">
          Make a quick update to this task.
        </p>
      </div>
      <Xbutton onClick={() => setIsEditTaskOpen(false)} />
    </header>
  );

  const titleField = <TitleField control={control} register={register} />;

  const descField = (
    <div>
      <label htmlFor="taskDesc" className="font-bold text-[0.9rem]">
        Description
        <span className="font-normal text-text-muted">{"(optional)"}</span>
      </label>
      <textarea
        {...register("description")}
        id="taskDesc"
        placeholder="Add a few details..."
        className="input"
        rows={4}
        autoComplete="off"
      ></textarea>
    </div>
  );

  const priorityField = (
    <div className="flex flex-col">
      <label htmlFor="taskPriority">Priority</label>
      <select
        {...register("priority")}
        id="taskPriority"
        className="border border-border-default rounded-md px-3 py-2 text-[0.8rem] font-medium text-text-primary focus:outline-1 focus:outline-primary shadow-sm"
      >
        {priorityArray.map((prty: Priority) => (
          <option key={prty} value={prty}>
            {prty[0].toUpperCase() + prty.slice(1)}
          </option>
        ))}
      </select>
    </div>
  );

  const actionBtns = (
    <div className="flex justify-end gap-2">
      <button
        type="button"
        className="shadow-sm border-border-default border rounded-[10px] px-3 py-1.5 font-medium text-text-primary cursor-pointer focus:outline-1 focus:outline-primary bg-bg-surface hover:filter hover:brightness-[97.5%]"
        onClick={() => setIsEditTaskOpen(false)}
      >
        Cancel
      </button>
      <button
        type="submit"
        className="bg-primary text-text-on-primary px-3 py-1.5 rounded-[10px] hover:bg-primary-hover cursor-pointer"
      >
        Save changes
      </button>
    </div>
  );

  return (
    <div
      aria-modal="true"
      role="dialogue"
      ref={modalRef}
      aria-labelledby="editTask"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsEditTaskOpen(false);
      }}
      className=" fixed overflow-y-auto inset-0 items-start justify-center flex z-30 backrop-blur-sm bg-bg-overlay"
    >
      <form
        className="bg-bg-surface flex my-auto flex-col gap-4 rounded-lg p-4 w-[clamp(250px,50vw,480px)]"
        onSubmit={handleSubmit(onSubmit)}
      >
        {header}
        {titleField}
        {descField}
        {priorityField}
        <hr className="text-border-default shadow-md font-medium" />
        {actionBtns}
      </form>
    </div>
  );
};

export default EditTask;
