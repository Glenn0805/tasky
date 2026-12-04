"use client";
import { useSortable } from "@dnd-kit/react/sortable";
import React from "react";
import { CollisionPriority } from "@dnd-kit/abstract";
import { cn } from "@/utils/cn";
const ListCardSortableWrapper = ({
  children,
  className,
  sortableId: id,
  index,
}: {
  children: React.ReactNode;
  className: string;
  sortableId: string;
  index: number;
}) => {
  const { ref, isDragging } = useSortable({
    id,
    index,
    type: "list-card",
    accept: ["list-card", "card"],
    collisionPriority: CollisionPriority.Low,
  });
  return (
    <div ref={ref} className={cn(className, isDragging && "opacity-80")}>
      {children}
    </div>
  );
};
export default ListCardSortableWrapper;
