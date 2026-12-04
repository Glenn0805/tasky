"use client";
import React, { ChangeEvent, useEffect, useState } from "react";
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
import { BoardMembersType, BoardType, UserType } from "@/types/board.type";
import { getUsersByEmailAddress } from "@/services/user.service";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "../tailgrids/core/avatar";
import { cn } from "@/utils/cn";
import { IoIosClose } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import { inviteMember } from "@/services/board.service";
import { useBoardStore } from "@/store/board.store";

const InviteMember = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [users, setUsers] = useState<UserType[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [value] = useDebounce(searchQuery, 400);
  const [selectedUser, setSelectedUser] = useState<UserType[]>([]);
  const board = useBoardStore.use.board();
  useEffect(() => {
    const query = value.trim();
    if (!query) {
      setUsers([]);
      return;
    }

    let cancelled = false;

    const search = async () => {
      const result = await getUsersByEmailAddress(query);
      if (!cancelled) setUsers(result); // ignore stale responses
    };

    search();
    return () => {
      cancelled = true;
    };
  }, [value]);

  const onSearchUser = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const onClose = (open: boolean) => {
    setIsOpen(open);
    setSearchQuery("");
    setSelectedUser([]);
    setUsers([]);
  };

  const onRemoveUser = (userId: string) => {
    setSelectedUser((prev) => prev.filter((user) => user.id !== userId));
  };

  const onInviteMembers = async () => {
    const members: BoardMembersType[] = selectedUser.map((selected) => ({
      board_id: board.id!,
      user_id: selected.id!,
    }));
    await inviteMember(members);
    onClose(false);
  };
  return (
    <OverlayWrapper>
      <Button onClick={() => onClose(true)} size={"sm"} variant={"success"}>
        <FiUserPlus />
        Invite member
      </Button>

      <Backdrop
        onOpenChange={onClose}
        isDismissable={false}
        isKeyboardDismissDisabled
        isOpen={isOpen}
      >
        <Dialog>
          <DialogHeader>
            <DialogTitle>Invite Member</DialogTitle>
            <DialogDescription>
              Invite team members to collaborate on this board. You can add
              their email addresses below. They will receive an invitation to
              join the board.
            </DialogDescription>
          </DialogHeader>

          <DialogBody>
            <div className="flex flex-col gap-4">
              <div className="flex gap-2 flex-wrap">
                {selectedUser.map((user) => {
                  return (
                    <div
                      key={user.id}
                      className="p-2 border rounded flex gap-2 items-center"
                    >
                      <div className="flex flex-col">
                        <span className="font-semibold text-sm text-black">
                          {user.full_name}
                        </span>
                        <span className="text-xs">{user.email_address}</span>
                      </div>
                      <MdDeleteOutline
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
              <Combobox
                aria-label="user-search"
                allowsEmptyCollection
                items={users}
              >
                <ComboboxInputWrapper>
                  <ComboboxInput
                    onChange={onSearchUser}
                    value={searchQuery}
                    className={"border-0"}
                    placeholder="Enter user email address to search"
                  />
                  <ComboboxTrigger />
                </ComboboxInputWrapper>
                <ComboboxContent>
                  <ComboboxList className={"gap-2 flex flex-col"}>
                    {users.map((user) => {
                      const isDisabled =
                        selectedUser.filter(
                          (selected) => selected.id === user.id,
                        ).length > 0;
                      return (
                        <ComboboxItem
                          id={user.id}
                          key={user.id}
                          textValue={user.id}
                          className={cn(
                            "px-2 flex justify-between cursor-pointer",
                            isDisabled && "bg-gray-100",
                          )}
                          isDisabled={isDisabled}
                          onClick={() => {
                            setSelectedUser((prev) => [...prev, { ...user }]);
                          }}
                        >
                          <div
                            className={cn(
                              "flex gap-2 text-black",
                              isDisabled && "text-gray-500",
                            )}
                          >
                            <div>
                              <Avatar size="sm" className="bg-red-300">
                                <AvatarImage
                                  src={user?.avatar_url || ""}
                                  alt="Profile picture of Random Person"
                                />
                                <AvatarFallback>JD</AvatarFallback>
                                <AvatarBadge status="online" />
                              </Avatar>
                            </div>
                            <div className="flex flex-col">
                              <span className="font-semibold ">
                                {user.full_name}
                              </span>
                              <span className="text-xs ">
                                {user.email_address}
                              </span>
                            </div>
                          </div>
                        </ComboboxItem>
                      );
                    })}
                  </ComboboxList>
                  <ComboboxEmpty>No results found</ComboboxEmpty>
                </ComboboxContent>
              </Combobox>
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose onClick={() => onClose(false)} appearance="outline">
              Cancel
            </DialogClose>
            <Button onClick={onInviteMembers}>Invite Members</Button>
          </DialogFooter>
        </Dialog>
      </Backdrop>
    </OverlayWrapper>
  );
};

export default InviteMember;
