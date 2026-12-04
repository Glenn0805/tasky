"use client";
import React, { useEffect, useState } from "react";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@components/tailgrids/core/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuHeader,
  DropdownMenuItem,
  DropdownMenuSection,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@components/tailgrids/core/dropdown";
import { RiLogoutCircleLine } from "react-icons/ri";
import { getUserDetails, logout } from "@/services/auth.service";
import { redirect } from "next/navigation";
import { UserType } from "@/types/board.type";

const UserAvatar = () => {
  const [user, setUser] = useState<UserType | null>(null);
  useEffect(() => {
    const fetchUser = async () => {
      const user = await getUserDetails();
      console.log("user", user);
      setUser(user);
    };
    fetchUser();
  }, []);
  const handleLogout = async () => {
    await logout();
    redirect("/login");
  };
  return (
    <DropdownMenu>
      <DropdownMenuTrigger>
        <Avatar size="sm" className="bg-red-300">
          <AvatarImage
            src={user?.avatar_url || ""}
            alt="Profile picture of Random Person"
          />
          <AvatarFallback>
            {user?.email_address?.[0]}
            {user?.email_address?.[1]}
          </AvatarFallback>
          <AvatarBadge status="online" />
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuSection>
          <DropdownMenuHeader className="py-3">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-bold">Account</span>
              <div className="flex gap-2 justify-center items-center ">
                <Avatar size="sm" className="bg-red-300">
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
                  <span>{user?.full_name}</span>
                  <span className="text-xs">{user?.email_address}</span>
                </div>
              </div>
            </div>
          </DropdownMenuHeader>

          <DropdownMenuItem
            className={" p-3"}
            onAction={() => redirect("/account")}
          >
            Account
          </DropdownMenuItem>
        </DropdownMenuSection>
        <DropdownMenuSeparator />
        <DropdownMenuSection>
          <DropdownMenuItem
            className={"text-red-700 hover:text-red-800 p-3"}
            onAction={handleLogout}
          >
            <RiLogoutCircleLine />
            Logout
          </DropdownMenuItem>
        </DropdownMenuSection>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default UserAvatar;
