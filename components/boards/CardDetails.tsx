"use client";
import React, { Dispatch, SetStateAction, useState } from "react";
import { Backdrop } from "../tailgrids/core/overlay";
import {
  Dialog,
  DialogClose,
  DialogFooter,
  DialogHeader,
} from "../tailgrids/core/dialog";
import { Button } from "../tailgrids/core/button";
import {
  CardAssigneeWithUserType,
  CardCheckListsGroupWithCheckLists,
  CardType,
} from "@/types/board.type";
import CardName from "./CardName";
import { IoIosAdd, IoIosClose } from "react-icons/io";
import { TextArea } from "../tailgrids/core/text-area";
import { TextField } from "../tailgrids/core/text-field";
import { Label } from "../tailgrids/core/label";
import CardLabel from "./CardLabel";
import BoardMember from "./BoardMember";
import {
  getLocalTimeZone,
  now,
  parseAbsolute,
  toCalendarDateTime,
  today,
} from "@internationalized/date";
import AppDatePicker from "../inputs/AppDatePicker";
import { Checkbox } from "../tailgrids/core/checkbox";
import CardOption from "./CardOption";
import { updateCard } from "@/services/card.service";
import AssignCardMember from "./AssignCardMember";
import { TIME_ZONE } from "@/hooks/useDateformat";
import CardCheckList from "./CardCheckList";
import AppCollapsible from "../layout/AppCollapsible";
interface Props {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  card: CardType;
  boardId: string;
  cardAssignees: CardAssigneeWithUserType[];
  setCardAssignees: Dispatch<SetStateAction<CardAssigneeWithUserType[]>>;
  setCheckLists: Dispatch<SetStateAction<CardCheckListsGroupWithCheckLists[]>>;
  checkLists: CardCheckListsGroupWithCheckLists[];
}

const CardDetails = ({
  isOpen,
  setIsOpen,
  card,
  boardId,
  cardAssignees,
  setCardAssignees,
  checkLists,
  setCheckLists,
}: Props) => {
  const [cardData, setCardData] = useState<CardType>(card);
  const [hasStarDate, setHasStartDate] = useState<boolean>(
    card.start_date !== null,
  );
  const onClose = () => {
    setIsOpen(false);
  };

  const onUpdate = async () => {
    await updateCard(
      { ...cardData, start_date: hasStarDate ? cardData.start_date : null },
      boardId,
    );
  };

  const onChange = (name: string, value: string) => {
    setCardData((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <Backdrop isDismissable={false} isKeyboardDismissDisabled isOpen={isOpen}>
      <Dialog
        showCloseButton={false}
        className="flex flex-col max-h-[90vh] px-0 pt-0 min-w-3xl"
      >
        <DialogHeader className="flex flex-row justify-between items-center shrink-0 border-b border-gray-200 p-5">
          <CardName
            card={card}
            boardId={boardId}
            className="text-xl! font-bold!"
          />
          <div className="flex flex-row gap-2">
            <CardOption card={card} boardId={boardId} />
            <IoIosClose size={24} onClick={onClose} />
          </div>
        </DialogHeader>
        <div className="overflow-auto py-5">
          <div className="flex flex-col gap-4 px-5 ">
            <AppCollapsible title="Members">
              <div className="flex flex-row gap-1 items-center flex-wrap">
                {cardAssignees.map((assignee) => (
                  <BoardMember key={assignee.user_id} user={assignee.user} />
                ))}
                <AssignCardMember
                  boardId={boardId}
                  card={card}
                  cardAssignees={cardAssignees}
                  setCardAssignees={setCardAssignees}
                />
              </div>
            </AppCollapsible>

            <AppCollapsible title="Labels">
              <div className="flex flex-row gap-1 items-center flex-wrap">
                <CardLabel />
                <Button appearance={"outline"} size="xs" className="p-1.5">
                  <IoIosAdd size={20} />
                </Button>
              </div>
            </AppCollapsible>
            <AppCollapsible title="Description">
              <TextField id="description" aria-label="description">
                <TextArea
                  value={cardData.description || ""}
                  onChange={(e) => {
                    onChange("description", e.target.value);
                  }}
                  name="description"
                  rows={12}
                  className="min-h-36 max-h-80"
                />
              </TextField>
            </AppCollapsible>
            <AppCollapsible title={`Checklists (${checkLists.length})`}>
              <div className="flex flex-row gap-1 items-center flex-wrap">
                <CardCheckList
                  cardId={card.id!}
                  checkLists={checkLists}
                  setCheckLists={setCheckLists}
                />
              </div>
            </AppCollapsible>
            <AppCollapsible title="Dates">
              <div className="flex flex-col gap-2">
                <TextField id="start-date" aria-label="start date">
                  <Checkbox
                    onChange={setHasStartDate}
                    isSelected={hasStarDate}
                    className="text-black"
                  >
                    Start Date
                  </Checkbox>
                  {hasStarDate && (
                    <AppDatePicker
                      date={
                        cardData.start_date
                          ? toCalendarDateTime(
                              parseAbsolute(cardData.start_date, TIME_ZONE),
                            )
                          : toCalendarDateTime(now(getLocalTimeZone()))
                      }
                      setDate={(date) => {
                        onChange(
                          "start_date",
                          date ? date.toDate(TIME_ZONE).toISOString() : "",
                        );
                      }}
                    />
                  )}
                </TextField>
                <TextField id="due-date" aria-label="due date">
                  <Label>Due Date </Label>
                  <AppDatePicker
                    name="due-date"
                    minValue={
                      cardData.start_date
                        ? toCalendarDateTime(
                            parseAbsolute(cardData.start_date, TIME_ZONE),
                          )
                        : today(getLocalTimeZone())
                    }
                    date={
                      cardData.due_date
                        ? toCalendarDateTime(
                            parseAbsolute(cardData.due_date, TIME_ZONE),
                          )
                        : null
                    }
                    setDate={(date) => {
                      onChange(
                        "due_date",
                        date ? date.toDate(TIME_ZONE).toISOString() : "",
                      );
                    }}
                  />
                </TextField>
              </div>
            </AppCollapsible>
          </div>
        </div>

        <DialogFooter className="shrink-0 border-t border-gray-200 px-5">
          <DialogClose size="sm" onClick={onClose} appearance={"outline"}>
            Cancel
          </DialogClose>
          <Button onClick={onUpdate} size="sm">
            Update
          </Button>
        </DialogFooter>
      </Dialog>
    </Backdrop>
  );
};

export default CardDetails;
