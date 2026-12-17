import React, { useRef, useState } from "react";
import { Button } from "../tailgrids/core/button";
import { Popover } from "@/components/tailgrids/core/popover";
import { TbDotsVertical } from "react-icons/tb";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSection,
  DropdownMenuTrigger,
} from "../tailgrids/core/dropdown";
import { ListType } from "@/types/board.type";
import { GoArchive } from "react-icons/go";
import { useAppDialog } from "@/hooks/useAppDialog";
import { archiveList } from "@/services/list.service";
import { useBoardStore } from "@/store/board.store";

interface Props {
  list: ListType;
}

const ListCardOption = ({ list }: Props) => {
  const { DialogWrapper, showDialog } = useAppDialog();
  const board = useBoardStore.use.board();
  const setLists = useBoardStore.use.setLists();
  const lists = useBoardStore.use.lists();
  const onArchive = async () => {
    showDialog({
      description: "This will archive this list",
      title: "Are you sure want to archive this list?",
      onConfirm: async () => {
        archiveList(list, board.id!);
        setLists(lists.filter((item) => item.id !== list.id));
      },
    });
    // await archiveCard(card, boardId);
  };
  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger>
          <TbDotsVertical />
        </DropdownMenuTrigger>
        <DropdownMenuContent>
          <DropdownMenuSection>
            <DropdownMenuItem onClick={onArchive} className={" p-3"}>
              <GoArchive /> Archive
            </DropdownMenuItem>
          </DropdownMenuSection>
        </DropdownMenuContent>
      </DropdownMenu>
      {DialogWrapper}
    </>
  );
};

export default ListCardOption;
