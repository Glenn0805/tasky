import {
  BoardMemberWithUserDataType,
  BoardType,
  BoardWithOwnerType,
  ListType,
  UserType,
} from "@/types/board.type";
import createSelectors from "@/utils/createSelector";
import { create } from "zustand";

interface BoardStore {
  board: BoardWithOwnerType;
  setBoard: (board: BoardWithOwnerType) => void;
  boardMembers: BoardMemberWithUserDataType[];
  setBoardMembers: (board: BoardMemberWithUserDataType[]) => void;
  lists: ListType[];
  setLists: (lists: ListType[]) => void;
  addNewList: (list: ListType) => void;
}

const useBoardStoreBase = create<BoardStore>()((set) => ({
  board: {},
  setBoard: (board) => set(() => ({ board })),
  boardMembers: [],
  setBoardMembers: (member) => set(() => ({ boardMembers: member })),
  lists: [],
  setLists: (lists) => set(() => ({ lists: lists })),
  addNewList: (list) => set((state) => ({ lists: [...state.lists, list] })),
}));

export const useBoardStore = createSelectors(useBoardStoreBase);
