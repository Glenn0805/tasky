"use client";
import React, { useRef, useState } from "react";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
  AvatarSize,
} from "../tailgrids/core/avatar";
import { UserType } from "@/types/board.type";
import { Popover } from "../tailgrids/core/popover";

interface Props {
  user: UserType;
  size?: AvatarSize;
}
const BoardMember = ({ user, size = "sm" }: Props) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLParagraphElement>(null);
  return (
    <>
      <Avatar
        ref={triggerRef}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(true);
        }}
        size={size}
      >
        <AvatarImage
          src={user?.avatar_url || ""}
          alt="Profile picture of Random Person"
        />
        <AvatarFallback>
          {user?.email_address?.[0]}
          {user?.email_address?.[1]}
        </AvatarFallback>
      </Avatar>
      <Popover
        isOpen={isOpen}
        onOpenChange={setIsOpen}
        triggerRef={triggerRef}
        className="bg-white shadow-lg rounded-md p-4  border-gray-200 border flex items-center gap-2"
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
          <span className="font-semibold text-sm">{user.full_name}</span>
          <span className="text-xs text-gray-500">{user.email_address}</span>
        </div>
      </Popover>
    </>
  );
};

export default BoardMember;
