import React, { useEffect, useState } from "react";
import { TextField } from "../tailgrids/core/text-field";
import { Input } from "../tailgrids/core/input";
import { cn } from "@/utils/cn";

interface Props {
  title: string;
  onUpdateCheckListName?: (newName: string) => void;
}

const ChecklistName = ({ title, onUpdateCheckListName }: Props) => {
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
    await onUpdateCheckListName?.(newName);
    setSavedName(newName);
    setIsEdit(false);
    setIsLoading(false);
  };
  return (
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
              placeholder="Enter Checklist name"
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
  );
};

export default ChecklistName;
