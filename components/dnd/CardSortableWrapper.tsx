"use client";
import { cn } from "@/utils/cn";
import { useSortable } from "@dnd-kit/react/sortable";
import React from "react";

const CardSortableWrapper = ({
  children,
  className,
  sortableId: id,
  index,
  column,
  onClick,
}: {
  children: React.ReactNode;
  className: string;
  sortableId: string;
  index: number;
  column: string;
  onClick?: () => void;
}) => {
  const { ref, isDragging } = useSortable({
    id,
    index,
    type: "card",
    accept: "card",
    group: column,
  });
  return (
    <div onClick={onClick} ref={ref} className={cn("opacity-80")}>
      <div
        className={cn(
          className,
          "transition-transform",
          isDragging && "rotate-6",
        )}
      >
        {children}
      </div>
    </div>
  );
};
export default CardSortableWrapper;
