import { type TaskItemType } from "../../context/TaskProvider";
import useTask from "../../hooks/useTask";
import Xbutton from "../ui/Xbutton";
import useEscapeModal from "../../hooks/useEscapeModal";
import useFocusTrap from "../../hooks/useFocusTrap";
import { useForm, type SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import TaskSchema from "../../models/TaskModel";
import { type TaskSchemaType } from "../../models/TaskModel";
import TitleField from "../TitleField";
import generateTimeStamp from "../../utils/generateTimeStamp";
import generateId from "../../utils/generateId";

type Priority = "low" | "medium" | "high";

const priorityArray: Priority[] = ["low", "medium", "high"];

type PropsType = {
  setIsCreateTaskOpen: (b: boolean) => void;
};

const CreateTask = ({ setIsCreateTaskOpen }: PropsType) => {
  const { dispatch, REDUCER_ACTION } = useTask();

  const { register, handleSubmit, control } = useForm<TaskSchemaType>({
    resolver: zodResolver(TaskSchema),
    defaultValues: {
      priority: "low",
    },
  });

  useEscapeModal(true, setIsCreateTaskOpen);
  const modalRef = useFocusTrap(true);

  const onSubmit: SubmitHandler<TaskSchemaType> = (data) => {
    const taskItem: TaskItemType = {
      ...data,
      id: generateId(),
      timeStamp: generateTimeStamp(),
      status: "pending",
    };
    dispatch({ type: REDUCER_ACTION.CREATE, payload: taskItem });
    setIsCreateTaskOpen(false);
  };

  const header = (
    <header className="flex justify-between">
      <div>
        <h2
          className="font-bold text-text-primary text-[1.2rem]"
          id="createTask"
        >
          Create a task
        </h2>
        <p className="text-[0.8rem] text-text-secondary">
          Add a new task to your list.
        </p>
      </div>
      <Xbutton onClick={() => setIsCreateTaskOpen(false)} />
    </header>
  );

  const titleField = <TitleField control={control} register={register} />;

  const descField = (
    <div>
      <label htmlFor="taskDesc" className="font-bold text-[0.9rem]">
        Description
        <span className="font-normal text-text-muted">{" (optional)"}</span>
      </label>
      <textarea
        id="taskDesc"
        placeholder="Add a few details..."
        className="input"
        rows={4}
        {...register("description")}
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
        onClick={() => setIsCreateTaskOpen(false)}
      >
        Cancel
      </button>
      <button
        type="submit"
        className="bg-primary text-text-on-primary px-3 py-1.5 rounded-[10px] hover:bg-primary-hover cursor-pointer"
      >
        Create task
      </button>
    </div>
  );

  return (
    <div
      ref={modalRef}
      aria-modal="true"
      role="dialogue"
      aria-labelledby="createTask"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsCreateTaskOpen(false);
      }}
      className=" fixed overflow-y-auto inset-0 items-start justify-center flex z-30 backrop-blur-sm bg-bg-overlay"
    >
      <form
        className="bg-bg-surface my-auto flex flex-col gap-4 rounded-lg p-4 w-[clamp(250px,50vw,480px)]"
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

export default CreateTask;
