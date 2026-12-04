import Lists from "@/components/boards/Lists";
import {
  getBoardById,
  getBoardMembersByBoardId,
} from "@/services/board.service";
import { getListsWithCardsByBoardId } from "@/services/list.service";
import { BoardMemberWithUserDataType } from "@/types/board.type";
import { Suspense } from "react";

interface Props {
  params: Promise<{ id: string }>;
}

async function BoardContent({ params }: Props) {
  const { id } = await params;
  const { data: board } = await getBoardById(id);
  const { cards, lists } = await getListsWithCardsByBoardId(id);
  const { members = [] } = await getBoardMembersByBoardId(id);
  if (!board) {
    return <span>Board not found</span>;
  }
  return (
    <Lists
      board={board}
      lists={lists}
      cardItems={cards}
      members={[
        { user_id: board.user?.id, user: board.user! },
        ...(members as BoardMemberWithUserDataType[]),
      ]}
    />
  );
}

export const Board = async ({ params }: Props) => {
  return (
    <Suspense fallback={<div>Loading board...</div>}>
      <BoardContent params={params} />
    </Suspense>
  );
};
export default Board;
