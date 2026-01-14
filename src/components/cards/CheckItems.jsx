import { RiCheckboxBlankCircleLine, RiCheckboxCircleFill } from "react-icons/ri";
import { updateCardItem } from "../../api/trello";

const CheckItems = ({ item, onToggle, onOpen }) => {
  const { id, name, dueComplete } = item;

  // handle checkbox state for each card
  async function handleCheck(e) {
    e.stopPropagation(); 
    await updateCardItem(id, {
      dueComplete: !dueComplete,
    });
    onToggle(id);
  }

  return (
    <div
      className="relative py-1 w-full rounded-xl flex"
      onClick={() => onOpen(item)}
    >
      <div className="group flex items-center gap-2 bg-background/90 w-full p-1.5 rounded-xl cursor-pointer">
        {dueComplete ? (
          <RiCheckboxCircleFill
            className="text-red-600 text-lg cursor-pointer"
            onClick={handleCheck}
          />
        ) : (
          <RiCheckboxBlankCircleLine
            className="
              opacity-0
              group-hover:opacity-100
              text-lg
              text-foreground
              transition-opacity
              cursor-pointer
            "
            onClick={handleCheck}
          />
        )}
        <span
          className={`
            transition-all duration-200 text-foreground
            ${dueComplete ? "" : "-translate-x-5 group-hover:translate-x-0"}
          `}
        >
          {name}
        </span>
      </div>
    </div>
  );
};

export default CheckItems;
