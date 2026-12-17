import { Database } from "./database.types";

export type BoardType = Partial<Database["public"]["Tables"]["boards"]["Row"]>;

export type ListType = Partial<Database["public"]["Tables"]["list"]["Row"]>;

export type CardType = Partial<Database["public"]["Tables"]["cards"]["Row"]>;

export type UserType = Partial<Database["public"]["Tables"]["user"]["Row"]>;

export type CardCheckLists = Partial<
  Database["public"]["Tables"]["card_check_lists"]["Row"]
>;

export type CardCheckListsGroup = Partial<
  Database["public"]["Tables"]["card_check_list_group"]["Row"]
>;

export type BoardMembersType = Partial<
  Database["public"]["Tables"]["board_members"]["Row"]
>;

export type CardAssigneeType = Partial<
  Database["public"]["Tables"]["card_assignee"]["Row"]
>;

export type ListWithCardsType = ListType & {
  cards: CardType[];
};

export type BoardMemberWithBoardDataType = BoardMembersType & {
  boards: BoardType;
};

export type BoardMemberWithUserDataType = BoardMembersType & {
  user: UserType;
};

export type BoardWithOwnerType = BoardType & { user?: UserType };

export type CardAssigneeWithUserType = CardAssigneeType & { user: UserType };

export type CardCheckListsGroupWithCheckLists = CardCheckListsGroup & {
  card_check_lists: CardCheckLists[];
};
