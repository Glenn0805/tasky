import {
  BoardMemberWithUserDataType,
  CardType,
  ListType,
} from "@/types/board.type";
import React from "react";
import ListName from "./ListName";
import CreateCardButton from "./CreateCardButton";
import Card from "./Card";
import ListCardSortableWrapper from "../dnd/ListCardSortableWrapper";
import ListCardDroppableWrapper from "../dnd/ListCardDroppableWrapper";
import ListCardOption from "./ListCardOption";
interface Props {
  list: ListType;
  index: number;
  cards: Record<string, CardType[]>;
}
const ListCard = (props: Props) => {
  const { list, index, cards } = props;
  return (
    <ListCardSortableWrapper
      index={index}
      sortableId={`board-${list.id!}`}
      className="bg-gray-50 w-72 rounded-xl shadow "
    >
      <div className="px-3 pt-3 rounded-t-xl flex justify-between">
        <ListName list={list} />
        <ListCardOption list={list} />
      </div>
      <div className="p-3  flex flex-col gap-3">
        <ListCardDroppableWrapper
          droppableId={list.id!}
          className="flex min-h-1.5 flex-col gap-3"
        >
          {cards[list.id!]?.map((card, index) => (
            <Card
              listId={list.id!}
              index={card.sort_number!}
              key={card.id}
              card={card}
              boardId={list.board_id || ""}
            />
          ))}
        </ListCardDroppableWrapper>
        <CreateCardButton list={list} />
      </div>
    </ListCardSortableWrapper>
  );
};

export default ListCard;
