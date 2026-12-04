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
import { CardType } from "@/types/board.type";
import { GoArchive } from "react-icons/go";
import { archiveCard } from "@/services/card.service";

interface Props {
  card: CardType;
  boardId: string;
}

const CardOption = ({ card, boardId }: Props) => {
  const onArchive = async () => {
    await archiveCard(card, boardId);
  };
  return (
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
  );
};

export default CardOption;
