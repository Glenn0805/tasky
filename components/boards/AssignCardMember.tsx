"use client";
import React, {
  ChangeEvent,
  Dispatch,
  SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "@/components/tailgrids/core/button";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/tailgrids/core/dialog";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputWrapper,
  ComboboxItem,
  ComboboxList,
  ComboboxTrigger,
} from "@/components/tailgrids/core/combobox";
import { useDebounce } from "use-debounce";
import { Backdrop, OverlayWrapper } from "@/components/tailgrids/core/overlay";
import { FiUserPlus } from "react-icons/fi";
import {
  BoardMembersType,
  BoardMemberWithUserDataType,
  BoardType,
  CardAssigneeWithUserType,
  CardType,
  UserType,
} from "@/types/board.type";
import { getUsersByEmailAddress } from "@/services/user.service";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "../tailgrids/core/avatar";
import { cn } from "@/utils/cn";
import { IoIosAdd, IoIosClose } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { inviteMember } from "@/services/board.service";
import { Popover } from "../tailgrids/core/popover";
import { IoCloseOutline } from "react-icons/io5";
import { useBoardStore } from "@/store/board.store";
import {
  assignMemberToCard,
  removeMemberToCard,
} from "@/services/card.service";

interface Props {
  boardId: string;
  card: CardType;
  boardMembers?: BoardMemberWithUserDataType[];
  cardAssignees?: CardAssigneeWithUserType[];
  setCardAssignees: Dispatch<SetStateAction<CardAssigneeWithUserType[]>>;
}
const AssignCardMember = ({ cardAssignees, card, setCardAssignees }: Props) => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  // const [selectedUser, setSelectedUser] = useState<UserType[]>([]);
  // console.log(cardAssignees);
  // useEffect(() => {
  //   setSelectedUser(
  //     cardAssignees?.map((assignee) => ({ ...assignee.user })) || [],
  //   );
  // }, [isOpen]);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const boardMembers = useBoardStore.use.boardMembers();
  const onClose = (open: boolean) => {
    setIsOpen(open);
    // setSelectedUser([]);
  };

  const onRemoveUser = async (userId: string) => {
    setCardAssignees((prev) => prev.filter((user) => user.user_id !== userId));
    await removeMemberToCard({
      cardId: card.id!,
      userId,
    });
  };

  const onAssignMembers = async (user: UserType) => {
    setCardAssignees((prev) => [...prev, { user_id: user.id!, user }]);
    await assignMemberToCard({
      userId: user.id!,
      cardId: card.id!,
    });
  };

  return (
    <>
      <Button
        ref={triggerRef}
        size="xs"
        onClick={() => onClose(true)}
        appearance={"outline"}
        className="p-1.5 rounded-full"
      >
        <IoIosAdd size={20} />
      </Button>
      <Popover
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        triggerRef={triggerRef}
        className="bg-white shadow-lg rounded-md p-2 border-gray-200 border flex items-center gap-2 min-w-72"
      >
        <div className="flex  w-full flex-col gap-2">
          <span className="text-center w-full text-md font-semibold">
            Members
          </span>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold">Card Members</span>
            {cardAssignees && cardAssignees?.length > 0 ? (
              <div className="flex flex-col gap-1">
                {cardAssignees?.map((assignee) => {
                  const user = assignee.user;
                  return (
                    <div
                      key={user.id}
                      className="flex flex-row gap-2 items-center justify-between  p-1 "
                    >
                      <div className="flex flex-row gap-2 items-center">
                        <Avatar size="sm">
                          <AvatarImage
                            src={user?.avatar_url || ""}
                            alt="Profile picture of Random Person"
                          />
                          <AvatarFallback>
                            {user?.email_address?.[0]}
                            {user?.email_address?.[1]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            {user.full_name}
                          </span>
                          <span className="text-xs text-gray-500">
                            {user.email_address}
                          </span>
                        </div>
                      </div>
                      <IoCloseOutline
                        onClick={() => {
                          onRemoveUser(user.id!);
                        }}
                        size={20}
                        className="hover:scale-105 text-destructive cursor-pointer"
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <span className="text-sm text-gray-500">No Card Member</span>
            )}
          </div>
          <div className="flex flex-col gap-1">
            <span className="text-sm font-semibold ">Board Members</span>
            {boardMembers.length > 0 ? (
              <div className="flex flex-col gap-1">
                {boardMembers
                  ?.filter((member) => {
                    return !cardAssignees?.find(
                      (selected) => selected.user_id == member.user_id,
                    )?.id;
                  })
                  .map((member) => {
                    const user = member.user;
                    return (
                      <div
                        key={user.id}
                        className="flex flex-row gap-2 items-center hover:bg-gray-200 p-1 cursor-pointer rounded"
                        onClick={() => {
                          onAssignMembers(user!);
                        }}
                      >
                        <Avatar size="sm">
                          <AvatarImage
                            src={user?.avatar_url || ""}
                            alt="Profile picture of Random Person"
                          />
                          <AvatarFallback>
                            {user?.email_address?.[0]}
                            {user?.email_address?.[1]}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex flex-col">
                          <span className="font-semibold text-sm">
                            {user.full_name}
                          </span>
                          <span className="text-xs text-gray-500">
                            {user.email_address}
                          </span>
                        </div>
                      </div>
                    );
                  })}
              </div>
            ) : (
              <span className="text-sm text-gray-500">Invite Member</span>
            )}
          </div>
        </div>
      </Popover>
    </>
  );
};

export default AssignCardMember;
