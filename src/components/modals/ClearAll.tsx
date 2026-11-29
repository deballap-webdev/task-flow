import type { TaskItemType } from "../../context/TaskProvider";
import useEscapeModal from "../../hooks/useEscapeModal";
import useFocusTrap from "../../hooks/useFocusTrap";
import useTask from "../../hooks/useTask";
import Xbutton from "../ui/Xbutton";

type PropsType = {
  setIsClearAllOpen: (b: boolean) => void;
  filteredTasks: TaskItemType[];
  type: "filtered" | "all";
};

const ClearAll = ({
  setIsClearAllOpen,
  type,
  filteredTasks = [],
}: PropsType) => {
  const { dispatch, REDUCER_ACTION } = useTask();
  const modalRef = useFocusTrap(true);

  const onClear = () => {
    if (type === "all") {
      dispatch({ type: REDUCER_ACTION.CLEAR });
    } else {
      filteredTasks.forEach((task) =>
        dispatch({ type: REDUCER_ACTION.DELETE, payload: { id: task.id } }),
      );
    }
    setIsClearAllOpen(false);
  };

  useEscapeModal(true, setIsClearAllOpen);

  return (
    <div
      ref={modalRef}
      role="dialogue"
      aria-modal="true"
      aria-labelledby="clear"
      className="fixed overflow-y-auto inset-0 items-start justify-center flex z-30 backrop-blur-sm bg-bg-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) setIsClearAllOpen(false);
      }}
    >
      <div className="bg-bg-surface p-3  my-auto w-[clamp(250px,50vw,480px)] rounded-xl flex flex-col gap-5">
        <div className="flex justify-between">
          <div>
            <h3 className="text-[1.2rem] font-bold" id="clear">
              Clear {type} tasks?
            </h3>
            <p className="text-text-muted ">This action cannot be undone</p>
          </div>
          <Xbutton onClick={() => setIsClearAllOpen(false)} />
        </div>
        <hr className="text-text-muted shadow-md border-border-default" />
        <div className="flex gap-2 self-end w-fit">
          <button
            className="focus:outline focus:outline-primary border border-border-default px-3 py-1.5 rounded-[10px] shadow-sm bg-bg-surface hover:brightness-96 hover:filter cursor-pointer"
            onClick={() => setIsClearAllOpen(false)}
          >
            Cancel
          </button>
          <button
            className="text-text-on-primary bg-danger hover:bg-danger-hover px-3 py-1.5 rounded-[10px] focus:outline-1 focus:outline-primary cursor-pointer"
            onClick={onClear}
          >
            Clear {type}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClearAll;
