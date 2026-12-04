"use client";
import React, { useEffect, useState } from "react";
import ListCardDragDropWrapper from "../dnd/ListCardDragDropWrapper";
import {
  BoardMemberWithUserDataType,
  BoardType,
  BoardWithOwnerType,
  CardType,
  ListType,
} from "@/types/board.type";
import { Breadcrumbs } from "../tailgrids/core/breadcrumbs";
import BoardName from "./BoardName";
import DeleteBoardButton from "./DeleteBoardButton";
import ListCard from "./ListCard";
import CreateListButton from "./CreateListButton";
import InviteMember from "./InviteMember";

import BoardMember from "./BoardMember";
import { AvatarGroup } from "../tailgrids/core/avatar";
import { useBoardStore } from "@/store/board.store";

interface Props {
  lists: ListType[];
  board: BoardWithOwnerType;
  cardItems: CardType[];
  members: BoardMemberWithUserDataType[];
}
const Lists = ({ lists, board, cardItems, members }: Props) => {
  const [cards, setCards] = useState<
    Record<string, CardType & { id: string }[]>
  >({});
  const setBoardState = useBoardStore.use.setBoard();
  const setBoardMembers = useBoardStore.use.setBoardMembers();
  const setList = useBoardStore.use.setLists();
  const listData = useBoardStore.use.lists();
  useEffect(() => {
    setBoardState(board);
    setBoardMembers(members);
    setList(lists);
  }, []);

  useEffect(() => {
    setCards(() =>
      Object.fromEntries(
        lists.map((list) => [
          list.id,
          cardItems.filter((card) => card.list_id === list.id) ?? [],
        ]),
      ),
    );
  }, [cardItems]);

  return (
    <ListCardDragDropWrapper cards={cards} setCards={setCards}>
      <div className="flex flex-col h-dvh ">
        <div className="flex justify-between bg-white p-3 items-center shrink-0 sticky top-0">
          <div>
            <Breadcrumbs
              dividerType="chevron"
              items={[
                { href: "/boards", label: "Boards" },
                {
                  href: `boards/${board.id!}`,
                  label: board.board_name!,
                },
              ]}
            />
            <BoardName />
          </div>
          <div className="flex gap-3 justify-center items-center">
            <AvatarGroup aria-label="board members">
              {members.map((member) => {
                const user = member.user;
                return <BoardMember key={user.id} user={user} />;
              })}
            </AvatarGroup>
            <InviteMember />
            <DeleteBoardButton id={board.id!} />
          </div>
        </div>
        {/* <ListCardDroppableWrapper droppableId="board" className="flex min-h-0 flex-1 flex-row items-start gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden overflow-y-hidden p-10 w-full"> */}
        <div className="flex min-h-0 flex-1 flex-row items-start gap-8 overflow-x-auto [&::-webkit-scrollbar]:hidden overflow-y-hidden p-10 w-full">
          {listData?.map((list, index) => (
            <ListCard index={index} key={list.id} list={list} cards={cards} />
          ))}
          <CreateListButton boardId={board.id!} />
        </div>
        {/* </ListCardDroppableWrapper> */}
      </div>
    </ListCardDragDropWrapper>
  );
};

export default Lists;
