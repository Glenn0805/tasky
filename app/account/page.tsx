"use client";
import {
  Avatar,
  AvatarBadge,
  AvatarFallback,
  AvatarImage,
} from "@/components/tailgrids/avatar";
import { Button } from "@/components/tailgrids/button";
import { Input } from "@/components/tailgrids/input";
import { Label } from "@/components/tailgrids/label";
import { TextField } from "@/components/tailgrids/text-field";
import { getUserDetails, updateUserDetails } from "@/services/auth.service";
import { UserType } from "@/types/board.type";
import React, { useEffect, useRef, useState } from "react";

const page = () => {
  const [user, setUser] = useState<UserType>();
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const prevUserValue = useRef<UserType | undefined>(user);

  useEffect(() => {
    if (isLoading) return;
    const setUserData = async () => {
      setIsLoading(true);
      const currentUser = await getUserDetails();
      if (currentUser) {
        setUser(currentUser);
        prevUserValue.current = currentUser;
      }
      setIsLoading(false);
    };

    setUserData();
  }, []);

  const onChangeHandler = (
    e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>,
  ) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const updateUserDetail = async () => {
    setIsLoading(true);
    let updatedUser = user;
    if (
      (user?.first_name !== prevUserValue.current?.first_name ||
        user?.last_name !== prevUserValue.current?.last_name) &&
      updatedUser
    ) {
      console.log("first");
      updatedUser.avatar_url = `https://ui-avatars.com/api/?name=${encodeURIComponent(user?.first_name + " " + user?.last_name)}&background=random`;
    }

    if (user) {
      const updatedData = await updateUserDetails({
        ...updatedUser,
      });
      if (updatedData) {
        setUser(updatedData);
        prevUserValue.current = updatedData;
      }
    }
    setIsLoading(false);
  };
  return (
    <div className="w-full items-center flex justify-center p-6 mt-20">
      <div className="flex p-5 pt-8 rounded-2xl bg-white max-w-1/5 w-full shadow-xl min-h-60">
        <div className="flex flex-col gap-3 w-full">
          <span className="text-xl font-bold">Account</span>
          <div className="flex flex-col gap-3 w-full">
            <div className="flex flex-col gap-2 w-full justify-center items-center">
              <Avatar size="xxl">
                <AvatarImage
                  src={user?.avatar_url || ""}
                  alt="Profile picture of Random Person"
                />
                <AvatarFallback>
                  {user?.first_name?.[0]}
                  {user?.first_name?.[1]}
                </AvatarFallback>
              </Avatar>
              <span className="text-lg">
                {user?.full_name || user?.email_address}
              </span>
            </div>

            <TextField
              id="email_address"
              className={"flex-1 "}
              aria-label="board-name"
              disabled
            >
              <Label>Email : </Label>
              <Input
                id="email_address"
                name="email_address"
                placeholder="Enter board name"
                className="disabled:text-gray-900"
                value={user?.email_address || ""}
                onChange={onChangeHandler}
              />
            </TextField>
            <TextField id="first_name" aria-label="board-name">
              <Label>First name : </Label>
              <Input
                disabled={isLoading}
                id="first_name"
                name="first_name"
                aria-label="board-name"
                placeholder="Enter board name"
                value={user?.first_name || ""}
                onChange={onChangeHandler}
              />
            </TextField>
            <TextField id="last_name" aria-label="board-name">
              <Label>Last name : </Label>
              <Input
                disabled={isLoading}
                id="last_name"
                name="last_name"
                aria-label="board-name"
                placeholder="Enter board name"
                value={user?.last_name || ""}
                onChange={onChangeHandler}
              />
            </TextField>
          </div>
          <div className="flex items-end w-full justify-end mt-5">
            <Button size={"sm"} onPress={updateUserDetail} pending={isLoading}>
              Save
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default page;
