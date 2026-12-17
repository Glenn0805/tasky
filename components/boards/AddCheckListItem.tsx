import React, { useEffect, useRef, useState } from "react";
import { Input } from "../tailgrids/core/input";
import { Button } from "../tailgrids/core/button";
import { IoCheckmark, IoCloseOutline } from "react-icons/io5";
import { IoIosAdd } from "react-icons/io";

interface Props {
  isLoading?: false;
  checkListId: string;
  currentCheckListInputId: string;
  onShowInput?: () => void;
  onCreateItem: (formData: FormData) => void;
}
const AddCheckListItem = ({
  isLoading,
  checkListId,
  currentCheckListInputId,
  onShowInput,
  onCreateItem,
}: Props) => {
  const createItemContainerRef = useRef<HTMLDivElement>(null);
  const [showAddInput, setShowAddInput] = useState(false);

  useEffect(() => {
    if (!showAddInput) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (isLoading) return; // don't close while saving
      if (!createItemContainerRef.current?.contains(e.target as Node)) {
        setShowAddInput(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [showAddInput, isLoading]);
  return (
    <div ref={createItemContainerRef}>
      <form action={onCreateItem}>
        {showAddInput && currentCheckListInputId == checkListId ? (
          <div className="flex gap-2">
            <Input
              name="check_list_item"
              disabled={isLoading}
              placeholder="Enter Item name"
              className="text-sm"
            />
            <div className="flex flex-row gap-2">
              <Button
                type="submit"
                pending={isLoading}
                size={"xs"}
                className="p-1.5 h-9"
              >
                <IoCheckmark />
              </Button>
              <Button
                onPress={() => setShowAddInput(false)}
                size={"xs"}
                disabled={isLoading}
                variant={"ghost"}
                className="p-1.5 h-9"
              >
                <IoCloseOutline />
              </Button>
            </div>
          </div>
        ) : (
          <span>
            <Button
              disabled={isLoading}
              onClick={() => {
                onShowInput?.();
                setShowAddInput(true);
              }}
              appearance={"outline"}
              size="xs"
              className="p-1.5 px-2 gap-1"
            >
              <IoIosAdd size={20} /> Add item
            </Button>
          </span>
        )}
      </form>
    </div>
  );
};

export default AddCheckListItem;
