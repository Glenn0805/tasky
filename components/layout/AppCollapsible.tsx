"use client";
import React, { useState } from "react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../tailgrids/core/collapsible";
import { FaAngleDown, FaAngleRight } from "react-icons/fa";

interface Props {
  title: string;
  children: React.ReactNode;
}
const AppCollapsible = ({ children, title }: Props) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <Collapsible
      defaultExpanded
      isExpanded={isOpen}
      onExpandedChange={setIsOpen}
      className="p-0! max-w-full! border-0"
    >
      <CollapsibleTrigger className="p-0!  ">
        <div className="flex gap-1 justify-center items-center">
          {isOpen ? <FaAngleDown /> : <FaAngleRight />}
          <span className="font-semibold">{title}</span>
        </div>
      </CollapsibleTrigger>
      <CollapsibleContent className="p-0! py-2!">{children}</CollapsibleContent>
    </Collapsible>
  );
};

export default AppCollapsible;
