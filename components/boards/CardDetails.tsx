"use client";
import React, { Dispatch, SetStateAction, useState } from "react";
import { Backdrop } from "../tailgrids/core/overlay";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogFooter,
  DialogHeader,
} from "../tailgrids/core/dialog";
import { Button } from "../tailgrids/core/button";
import {
  BoardMemberWithUserDataType,
  CardAssigneeWithUserType,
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
interface Props {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
  card: CardType;
  boardId: string;
  cardAssignees: CardAssigneeWithUserType[];
  setCardAssignees: Dispatch<SetStateAction<CardAssigneeWithUserType[]>>;
}

const CardDetails = ({
  isOpen,
  setIsOpen,
  card,
  boardId,
  cardAssignees,
  setCardAssignees,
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
      <Dialog showCloseButton={false}>
        <DialogHeader className="flex flex-row justify-between items-center">
          <CardName
            card={card}
            boardId={boardId}
            className="text-lg font-bold!"
          />
          <div className="flex flex-row gap-2">
            <CardOption card={card} boardId={boardId} />
            <IoIosClose size={24} onClick={onClose} />
          </div>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-2">
              <Label>Members </Label>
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
            </div>

            <div className="flex flex-col gap-2">
              <Label>Labels </Label>
              <div className="flex flex-row gap-1 items-center flex-wrap">
                <CardLabel />
                <Button appearance={"outline"} size="xs" className="p-1.5">
                  <IoIosAdd size={20} />
                </Button>
              </div>
            </div>

            <TextField id="description" aria-label="description">
              <Label>Description </Label>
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
            <div className="flex flex-col gap-2">
              <Label>Checklist </Label>
              <div className="flex flex-row gap-1 items-center flex-wrap">
                <CardCheckList />
              </div>
              <span>
                <Button appearance={"outline"} size="xs" className="p-1.5">
                  <IoIosAdd size={20} /> Add item
                </Button>
              </span>
            </div>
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
        </DialogBody>
        <DialogFooter>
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
