import React from "react";
import Header from "@/components/layout/Header";

const AccountLayout = async ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Header />
      {children}
    </>
  );
};

export default AccountLayout;
