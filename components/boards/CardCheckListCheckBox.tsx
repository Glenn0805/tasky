import React, { useEffect, useState } from "react";
import { Checkbox } from "../tailgrids/core/checkbox";
import { cn } from "@/utils/cn";
import { TextField } from "../tailgrids/core/text-field";
import { Input } from "../tailgrids/core/input";
import { useBoardStore } from "@/store/board.store";
import { IoCloseOutline } from "react-icons/io5";
import { removeChecklistItemById } from "@/services/card.service";
interface Props {
  isComplete?: boolean;
  title: string;
  onChange?: (isCheck: boolean) => void;
  onUpdateItemName?: (newName: string) => void;
  onRemove?: () => void;
}
const CardCheckListCheckBox = ({
  isComplete,
  title,
  onChange,
  onUpdateItemName,
  onRemove,
}: Props) => {
  const [isCompleted, setIsCompleted] = useState<boolean>(isComplete || false);
  const [isEdit, setIsEdit] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [savedName, setSavedName] = useState(title ?? "");
  const [draft, setDraft] = useState(savedName);

  useEffect(() => {
    setSavedName(title ?? "");
  }, [title]);

  const cancel = () => {
    setDraft(savedName);
    setIsEdit(false);
  };

  const onUpdate = async () => {
    const newName = draft.trim();
    if (!newName || newName === savedName) return cancel();

    setIsLoading(true);
    await onUpdateItemName?.(newName);
    setSavedName(newName);
    setIsEdit(false);
    setIsLoading(false);
  };

  return (
    <div className="flex gap-2 items-center group/delete">
      <Checkbox
        onChange={(isComplete) => {
          onChange?.(isComplete);
          setIsCompleted(isComplete);
        }}
        isSelected={isCompleted}
        className="text-black"
      />
      <span className={cn(isCompleted && "line-through", "text-black")}>
        <div
          className="flex flex-row gap-2 items-center w-full "
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          {isEdit ? (
            <form action={onUpdate}>
              <TextField aria-label="card-name" disabled={isLoading}>
                <Input
                  name="card_name"
                  placeholder="Enter Item name"
                  className={"text-sm"}
                  autoFocus
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onFocus={(e) => {
                    e.target.select();
                  }}
                  onBlur={() => {
                    if (!isLoading) cancel();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Escape") e.currentTarget.blur();
                  }}
                />
              </TextField>
            </form>
          ) : (
            <span
              onClick={() => {
                setDraft(savedName);
                setIsEdit(true);
              }}
              className={cn(
                "font-normal cursor-pointer p-1 rounded hover:bg-gray-200 ",
              )}
            >
              {savedName}
            </span>
          )}
        </div>
      </span>
      <IoCloseOutline
        onClick={onRemove}
        className="hidden  group-hover/delete:block hover:scale-105 cursor-pointer"
      />
    </div>
  );
};

export default CardCheckListCheckBox;
