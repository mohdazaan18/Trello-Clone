import axios from "axios";

// Base Trello API URL
const BASE_URL = import.meta.env.VITE_BASE_URL;

// Auth details from Vite env
const KEY = import.meta.env.VITE_TRELLO_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

// Axios instance with shared config
const client = axios.create({
  baseURL: BASE_URL,
  params: {
    key: KEY,
    token: TOKEN,
  },
});

// Fetch all boards for the current user
export const getBoards = async ({ signal }) => {
  const response = await client.get("/members/me/boards", {
    params: {
      fields: "name,url,prefs",
    },
    signal, // allows request cancellation
  });

  return response.data;
};

// Fetch a single board by id
export const getBoardById = async (boardId) => {
  if (!boardId) {
    throw new Error("boardId is required");
  }

  const response = await client.get(`/boards/${boardId}`, {
    params: {
      fields: "id,name,prefs",
    },
  });

  return response.data;
};

// Get all lists for a board (including closed)
export const getLists = async (boardId) => {
  const response = await client.get(`/boards/${boardId}/lists`, {
    params: {
      fields: "id,name,closed",
      filter: "all",
    },
  });

  return response.data;
};

// Create a new board
export const createBoard = async (name) => {
  const response = await client.post("/boards", null, {
    params: { name },
  });

  return { ...response.data };
};

// Fetch cards for a specific list
export const getCardsForEachList = async (listId) => {
  const response = await client.get(`/lists/${listId}/cards`, {
    params: {
      fields: "name,dueComplete",
    },
  });

  return response.data;
};

// Update card fields (used for dueComplete, name, etc.)
export const updateCardItem = async (cardId, updates) => {
  const response = await client.put(`/cards/${cardId}`, null, {
    params: updates,
  });

  return response.data;
};

// Create a new card inside a list
export const createCard = async (listId, name) => {
  const response = await client.post("/cards", null, {
    params: {
      idList: listId,
      name,
    },
  });

  return response.data;
};

// Create a new list on a board
export const createList = async (boardId, name) => {
  const response = await client.post("/lists", null, {
    params: {
      idBoard: boardId,
      name,
    },
  });

  return response.data;
};

// Fetch all checklists attached to a card
export const getChecklistsForCard = async (cardId) => {
  const res = await client.get(`/cards/${cardId}/checklists`);
  return res.data;
};

// Update checklist item state (complete / incomplete)
export const updateChecklistItem = async (
  cardId,
  checklistId,
  itemId,
  state
) => {
  return client.put(
    `/cards/${cardId}/checklist/${checklistId}/checkItem/${itemId}`,
    null,
    { params: { state } }
  );
};

// Add a new item to a checklist
export const addChecklistItem = async (checklistId, name) => {
  const res = await client.post(
    `/checklists/${checklistId}/checkItems`,
    null,
    { params: { name } }
  );

  return res.data;
};

// Create a checklist for a card
export const createChecklist = async (cardId, name) => {
  const res = await client.post("/checklists", null, {
    params: {
      idCard: cardId,
      name,
    },
  });

  return res.data;
};
