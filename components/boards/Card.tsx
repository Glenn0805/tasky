import {
  BoardMemberWithUserDataType,
  CardAssigneeWithUserType,
  CardCheckListsGroupWithCheckLists,
  CardType,
} from "@/types/board.type";
import React, { useEffect, useState } from "react";
import CardName from "./CardName";
import CardSortableWrapper from "../dnd/CardSortableWrapper";

import CardDetails from "./CardDetails";
import { OverlayWrapper } from "../tailgrids/core/overlay";
import {
  getCardAssigneesByCardId,
  getCheckListsByCardId,
} from "@/services/card.service";
import { AvatarGroup } from "../tailgrids/core/avatar";
import BoardMember from "./BoardMember";
import { CiClock2 } from "react-icons/ci";
import { now, parseAbsolute } from "@internationalized/date";
import { TIME_ZONE, useDateformat } from "@/hooks/useDateformat";
import { cn } from "@/utils/cn";
import { MdChecklist } from "react-icons/md";
interface Props {
  card: CardType;
  boardId: string;
  listId: string;
  index: number;
}
const Card = ({ card, boardId, index }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [cardAssignees, setCardAssignees] = useState<
    CardAssigneeWithUserType[]
  >([]);
  const [checkLists, setCheckLists] = useState<
    CardCheckListsGroupWithCheckLists[]
  >([]);
  const formatter = useDateformat({
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  });

  const allCards = checkLists.flatMap((item) => item.card_check_lists);
  const completedCards = allCards.filter((item) => item.is_completed);
  const dueDate = card.due_date
    ? parseAbsolute(card.due_date, TIME_ZONE)
    : null;
  const isOverdue = dueDate ? dueDate.compare(now(TIME_ZONE)) < 0 : false;

  useEffect(() => {
    const getCardAssignee = async () => {
      if (!card.id) return;
      const assignees = await getCardAssigneesByCardId(card.id);
      setCardAssignees(assignees);
    };

    const getCardCheckLists = async () => {
      if (!card.id) return;
      const cardCheckLists = await getCheckListsByCardId(card.id);
      setCheckLists(cardCheckLists);
    };
    getCardAssignee();
    getCardCheckLists();
  }, []);

  return (
    <OverlayWrapper>
      <CardSortableWrapper
        column={card.id!}
        index={index}
        sortableId={card.id!}
        className=" rounded-lg bg-white shadow w-full p-3 flex flex-col gap-1"
        onClick={() => setIsOpen(true)}
      >
        <span className=" rounded-t-lg  ">
          <CardName card={card} boardId={boardId} />
        </span>
        {allCards.length > 0 && (
          <span
            className={cn(
              "flex gap-1 items-center text-sm",
              completedCards.length == allCards.length &&
                "text-alert-success-button-text",
            )}
          >
            <MdChecklist />
            {completedCards.length} /{allCards.length}
          </span>
        )}
        <div className="flex  items-center w-full">
          {dueDate && (
            <span
              className={cn(
                "text-sm font-medium flex gap-1 items-center",
                isOverdue && "text-alert-danger-title font-semibold",
              )}
            >
              <CiClock2 />
              {formatter.format(dueDate.toDate())}
            </span>
          )}
          <div className="self-end ml-auto">
            <AvatarGroup aria-label="board members">
              {cardAssignees.map((member) => {
                const user = member.user;
                return <BoardMember key={user.id} user={user} />;
              })}
            </AvatarGroup>
          </div>
        </div>
      </CardSortableWrapper>

      <CardDetails
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        card={card}
        boardId={boardId}
        cardAssignees={cardAssignees}
        setCardAssignees={setCardAssignees}
        checkLists={checkLists}
        setCheckLists={setCheckLists}
      />
    </OverlayWrapper>
  );
};

export default Card;
