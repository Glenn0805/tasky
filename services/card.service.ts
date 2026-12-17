"use server";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import {
  CardAssigneeWithUserType,
  CardCheckLists,
  CardCheckListsGroup,
  CardType,
} from "@/types/board.type";
import { revalidatePath } from "next/cache";

export const getAllCardsByListId = async (listId: string) => {
  if (!listId) {
    throw new Error("Failed to get Cards: ListId is required");
  }
  const supabase = await createSupabaseServerClient();
  const { data, count, error } = await supabase
    .from("cards")
    .select("*")
    .eq("list_id", listId)
    .or("is_archived.eq.false,is_archived.eq.NULL")
    .order("sort_number");

  if (error) {
    throw new Error(error.message);
  }

  return { data, count, error };
};

export const createCard = async (card: CardType, boardId: string) => {
  const supabase = await createSupabaseServerClient();
  const { data: lastRow } = await supabase
    .from("cards")
    .select("sort_number")
    .eq("list_id", card.list_id!)
    .order("sort_number", { ascending: false })
    .limit(1)
    .single();
  const { error } = await supabase.from("cards").insert({
    ...card,
    sort_number: Number(lastRow?.sort_number || 0) + 1,
  });
  if (error) {
    throw new Error(error.message);
  }
  revalidatePath(`/boards/${boardId}`);
};

export const updateCard = async (card: CardType, boardId: string) => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("cards")
    .update({
      ...card,
    })
    .eq("id", card.id!);

  revalidatePath(`/boards/${boardId}`);
  if (error) {
    throw new Error(error.message);
  }
};

export const updateCardSortNumber = async (
  cards: CardType[],
  boardId: string,
) => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("cards")
    .upsert(cards, { onConflict: "id" });
  if (error) {
    throw new Error(error.message);
  }
  // revalidatePath(`/boards/${boardId}`);
};

export const archiveCard = async (card: CardType, boardId: string) => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("cards")
    .update({
      ...card,
      archived_at: new Date().toISOString(),
      is_archived: true,
    })
    .eq("id", card.id!);

  revalidatePath(`/boards/${boardId}`);
  if (error) {
    throw new Error(error.message);
  }
};

export const assignMemberToCard = async ({
  cardId,
  userId,
}: {
  cardId: string;
  userId: string;
}) => {
  const supabase = await createSupabaseServerClient();
  const { error, data } = await supabase
    .from("card_assignee")
    .insert({
      card_id: cardId,
      user_id: userId,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(`failed to assign member to card: ${error.message}`);
  }

  return data;
};

export const getCardAssigneesByCardId = async (cardId: string) => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("card_assignee")
    .select("*,user(*)")
    .eq("card_id", cardId);

  if (error) {
    throw new Error(`failed to get card assignees: ${error.message}`);
  }

  return data as CardAssigneeWithUserType[];
};

export const removeMemberToCard = async ({
  cardId,
  userId,
}: {
  cardId: string;
  userId: string;
}) => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("card_assignee")
    .delete()
    .eq("user_id", userId)
    .eq("card_id", cardId);

  if (error) {
    throw new Error(`failed to remove member to card: ${error.message}`);
  }
};

export const createCheckList = async (
  checkListName: string,
  cardId: string,
) => {
  const supabase = await createSupabaseServerClient();
  const { error, data } = await supabase
    .from("card_check_list_group")
    .insert({
      check_list_name: checkListName,
      card_id: cardId,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(`failed to create Checklist to card: ${error.message}`);
  }

  return data;
};

export const getCheckListsByCardId = async (cardId: string) => {
  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("card_check_list_group")
    .select("*,card_check_lists(*)")
    .eq("card_id", cardId);

  if (error) {
    throw new Error(`failed to get card assignees: ${error.message}`);
  }

  return data;
};

export const addItemInChecklistByChecklistId = async (item: CardCheckLists) => {
  const supabase = await createSupabaseServerClient();
  const { error, data } = await supabase
    .from("card_check_lists")
    .insert({
      ...item,
      is_completed: false,
    })
    .select("*")
    .single();

  if (error) {
    throw new Error(`failed to create Checklist to card: ${error.message}`);
  }

  return data;
};

export const updateChecklistItem = async (item: CardCheckLists) => {
  const supabase = await createSupabaseServerClient();
  const { error, data } = await supabase
    .from("card_check_lists")
    .update({
      ...item,
    })
    .eq("id", item.id!)
    .select("*")
    .single();

  if (error) {
    throw new Error(`failed to update Checklist item: ${error.message}`);
  }
  return data;
};

export const removeChecklistItemById = async (id: string) => {
  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("card_check_lists")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`failed to delete Checklist item: ${error.message}`);
  }
};

export const removeChecklistById = async (id: string) => {
  const supabase = await createSupabaseServerClient();

  const { error: listItemError } = await supabase
    .from("card_check_lists")
    .delete()
    .eq("card_check_list_group_id", id);

  if (listItemError) {
    throw new Error(
      `failed to delete Checklist item: ${listItemError.message}`,
    );
  }

  const { error } = await supabase
    .from("card_check_list_group")
    .delete()
    .eq("id", id);

  if (error) {
    throw new Error(`failed to delete Checklist: ${error.message}`);
  }
};

export const updateChecklist = async (item: CardCheckListsGroup) => {
  const supabase = await createSupabaseServerClient();
  const { error, data } = await supabase
    .from("card_check_list_group")
    .update({
      ...item,
    })
    .eq("id", item.id!)
    .select("*")
    .single();

  if (error) {
    throw new Error(`failed to update Checklist: ${error.message}`);
  }
  return data;
};
