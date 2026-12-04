import type { Control, UseFormRegister } from "react-hook-form";
import type { TaskSchemaType } from "../models/TaskModel";
import { useFormState, useWatch } from "react-hook-form";

type PropsType = {
  control: Control<TaskSchemaType>;
  register: UseFormRegister<TaskSchemaType>;
};

const TitleField = ({ control, register }: PropsType) => {
  const title = useWatch({ control, name: "title" });
  const isOverLimit = title?.length > 80;

  const { errors } = useFormState({ control, name: "title" });
  //const hasError = Boolean(errors.title) || isOverLimit;

  return (
    <div className="flex flex-col">
      <label htmlFor="taskTitle" className="font-bold text-[0.9rem]">
        Title
      </label>

      <div className="flex flex-col items-end">
        <input
          type="text"
          id="taskTitle"
          placeholder="What needs to get done?"
          className={`${isOverLimit ? "text-danger" : "text-text-secondary"} input`}
          autoComplete="off"
          {...register("title")}
        />

        <div className="flex justify-between w-full items-center mt-1 text-[0.8rem] font-medium">
          <span className="text-danger">{errors.title?.message}</span>
          <p
            className={` text-[0.8rem] font-medium ${title?.length > 80 ? "text-danger" : "text-text-secondary"}`}
          >
            {title?.length}/80
          </p>
        </div>
      </div>
    </div>
  );
};

export default TitleField;
