import React, {
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import CardCheckListCheckBox from "./CardCheckListCheckBox";
import { Button } from "../tailgrids/core/button";
import { IoIosAdd } from "react-icons/io";
import { Input } from "../tailgrids/core/input";
import { IoCheckmark, IoCloseOutline } from "react-icons/io5";
import {
  addItemInChecklistByChecklistId,
  createCheckList,
  removeChecklistById,
  removeChecklistItemById,
  updateChecklist,
  updateChecklistItem,
} from "@/services/card.service";
import {
  CardCheckLists,
  CardCheckListsGroup,
  CardCheckListsGroupWithCheckLists,
} from "@/types/board.type";
import { CiBoxList } from "react-icons/ci";
import AddCheckListItem from "./AddCheckListItem";
import { MdDeleteOutline } from "react-icons/md";
import ChecklistName from "./ChecklistName";
import AppConfirmationDialog from "../layout/AppConfirmationDialog";
import { useAppDialog } from "@/hooks/useAppDialog";
interface Props {
  cardId: string;
  setCheckLists: Dispatch<SetStateAction<CardCheckListsGroupWithCheckLists[]>>;
  checkLists: CardCheckListsGroupWithCheckLists[];
}
const CardCheckList = ({ cardId, checkLists, setCheckLists }: Props) => {
  const [showAddCheckListInput, setShowAddCheckListInput] = useState(false);
  const createCheckListContainerRef = useRef<HTMLDivElement>(null);
  const [currentCheckListInputId, setCurrentCheckListInputId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { DialogWrapper, showDialog } = useAppDialog();
  useEffect(() => {
    if (!showAddCheckListInput) return;

    const handlePointerDown = (e: PointerEvent) => {
      if (isLoading) return; // don't close while saving
      if (!createCheckListContainerRef.current?.contains(e.target as Node)) {
        setShowAddCheckListInput(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    return () => document.removeEventListener("pointerdown", handlePointerDown);
  }, [showAddCheckListInput, isLoading]);

  const onCreateCheckList = async (formData: FormData) => {
    const checkListName = String(formData.get("check_list_name"));
    if (!checkListName.trim()) return;
    setIsLoading(true);
    const newCheckList = await createCheckList(checkListName, cardId);
    setCheckLists((prev) => [
      ...prev,
      { ...newCheckList, card_check_lists: [] },
    ]);
    setShowAddCheckListInput(false);
    setIsLoading(false);
  };

  const onCreateItem = async (formData: FormData) => {
    const checkListItem = String(formData.get("check_list_item"));
    if (!checkListItem.trim()) return;
    setIsLoading(true);
    const newCheckList = await addItemInChecklistByChecklistId({
      card_check_list_group_id: currentCheckListInputId,
      card_id: cardId,
      title: checkListItem,
    });
    setCheckLists((prev) => {
      return prev.map((item) => {
        if (item.id == newCheckList.card_check_list_group_id) {
          return {
            ...item,
            card_check_lists: [...item.card_check_lists, newCheckList],
          };
        }
        return item;
      });
    });
    setShowAddCheckListInput(false);
    setIsLoading(false);
  };

  const onUpdateListItemName = async (
    newName: string,
    item: CardCheckLists,
  ) => {
    const updatedItem = await updateChecklistItem({
      ...item,
      title: newName,
    });
    setCheckLists((prev) => {
      return prev.map((listItem) => {
        if (listItem.id == updatedItem.card_check_list_group_id) {
          return {
            ...listItem,
            card_check_lists: listItem.card_check_lists.map((checklistitem) => {
              if (checklistitem.id == item.id) {
                return updatedItem;
              }
              return checklistitem;
            }),
          };
        }
        return listItem;
      });
    });
  };

  const onCompleteItem = async (item: CardCheckLists) => {
    const updatedItem = await updateChecklistItem(item);
    setCheckLists((prev) => {
      return prev.map((listItem) => {
        if (listItem.id == updatedItem.card_check_list_group_id) {
          return {
            ...listItem,
            card_check_lists: listItem.card_check_lists.map((checklistitem) => {
              if (checklistitem.id == item.id) {
                return item;
              }
              return checklistitem;
            }),
          };
        }
        return listItem;
      });
    });
  };

  const onRemoveById = async (id: string, groupId: string) => {
    await removeChecklistItemById(id);
    setCheckLists((prev) => {
      return prev.map((listItem) => {
        if (listItem.id == groupId) {
          return {
            ...listItem,
            card_check_lists: listItem.card_check_lists.filter(
              (checklistitem) => {
                return checklistitem.id !== id;
              },
            ),
          };
        }
        return listItem;
      });
    });
  };

  const onRemoveChecklistById = async (id: string) => {
    showDialog({
      description: "This action cannot be undone. ",
      title: "Are you sure you want to delete this?",
      onConfirm: async () => {
        setIsLoading(true);
        await removeChecklistById(id);
        setCheckLists((prev) => {
          return prev.filter((listItem) => {
            return listItem.id !== id;
          });
        });
        setIsLoading(false);
      },
    });
  };

  const onUpdateListName = async (
    newName: string,
    item: CardCheckListsGroup,
  ) => {
    const updatedItem = await updateChecklist({
      ...item,
      check_list_name: newName,
    });
    setCheckLists((prev) => {
      return prev.map((listItem) => {
        if (listItem.id == updatedItem.id) {
          return {
            ...updatedItem,
            card_check_lists: listItem.card_check_lists,
          };
        }
        return listItem;
      });
    });
  };
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex flex-col gap-2 ml-5">
        {checkLists.map((checkListGroup) => (
          <div key={checkListGroup.id} className="flex flex-col ">
            <div className="flex justify-between items-center">
              <span className="flex gap-1.5 items-center font-medium text-black">
                <CiBoxList size={20} />
                <ChecklistName
                  title={checkListGroup.check_list_name!}
                  onUpdateCheckListName={async (newName) => {
                    await onUpdateListName(newName, {
                      card_id: checkListGroup.card_id,
                      check_list_name: newName,
                      id: checkListGroup.id,
                    });
                  }}
                />
              </span>
              <Button
                disabled={isLoading}
                onClick={async () => {
                  await onRemoveChecklistById(checkListGroup.id!);
                }}
                size={"xs"}
                variant={"ghost"}
              >
                <MdDeleteOutline size={"12"} color={"red"} />
              </Button>
            </div>
            <div className="ml-5">
              {checkListGroup.card_check_lists.map((list) => (
                <CardCheckListCheckBox
                  key={list.id}
                  title={list.title!}
                  onRemove={async () => {
                    await onRemoveById(
                      list.id!,
                      list.card_check_list_group_id!,
                    );
                  }}
                  isComplete={list.is_completed || false}
                  onChange={async (isComplete) => {
                    await onCompleteItem({
                      ...list,
                      is_completed: isComplete,
                    });
                  }}
                  onUpdateItemName={async (newName) => {
                    await onUpdateListItemName(newName, list);
                  }}
                />
              ))}
              <div className="mt-2">
                <AddCheckListItem
                  onCreateItem={onCreateItem}
                  onShowInput={() => {
                    setCurrentCheckListInputId(checkListGroup.id!);
                    setShowAddCheckListInput(false);
                  }}
                  checkListId={checkListGroup.id!}
                  currentCheckListInputId={currentCheckListInputId}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div ref={createCheckListContainerRef}>
        <form action={onCreateCheckList}>
          {showAddCheckListInput ? (
            <div className="flex gap-2">
              <Input
                disabled={isLoading}
                placeholder="Enter Item name"
                className="text-sm"
                name="check_list_name"
              />
              <div className="flex flex-row gap-2">
                <Button
                  type="submit"
                  pending={isLoading}
                  size={"xs"}
                  className="p-1.5 h-9 "
                >
                  <IoCheckmark />
                </Button>
                <Button
                  onPress={() => setShowAddCheckListInput(false)}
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
                  setShowAddCheckListInput(true);
                  setCurrentCheckListInputId("");
                  // setShowAddInput(false);
                }}
                appearance={"outline"}
                size="xs"
                className="p-1.5 px-2 gap-1"
              >
                <IoIosAdd size={20} /> Add new Checklist
              </Button>
            </span>
          )}
        </form>
      </div>
      {DialogWrapper}
    </div>
  );
};

export default CardCheckList;
