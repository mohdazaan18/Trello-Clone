import axios from "axios";

const BASE_URL = "https://api.trello.com/1";

const KEY = import.meta.env.VITE_TRELLO_KEY;
const TOKEN = import.meta.env.VITE_TRELLO_TOKEN;

const client = axios.create({
  baseURL: BASE_URL,
  params: {
    key: KEY,
    token: TOKEN,
  },
});

export const getBoards = async ({ signal }) => {
  const response = await client.get('/members/me/boards', {
    params: {
      fields: 'name,url,prefs',
    },
    signal,
  });
  return response.data;
};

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

export const getLists = async (boardId) => {
  const response = await client.get(`/boards/${boardId}/lists`, {
    params: {
      fields: "id,name,closed",
      filter: "all", 
    },
  });

  return response.data;
};

export const createBoard = async (name) => {
  const response = await client.post('/boards', null, {
    params: { name },
  });
  return { ...response.data};
};

export const getCardsForEachList = async (listId) => {

  const response = await client.get(`/lists/${listId}/cards`, {
    params: {
      fields: "name,dueComplete",
    },
  });

  return response.data;
};

export const updateCardItem = async (cardId, updates) => {
  const response = await client.put(`/cards/${cardId}`, null, {
    params: updates,
  });

  return response.data;
};

export const createCard = async (listId, name) => {
  const response = await client.post('/cards', null, {
    params: {
      idList: listId,
      name,
    },
  });
  return response.data;
};


export const createList = async (boardId, name) => {
  const response = await client.post('/lists', null, {
    params: {
      idBoard: boardId,
      name,
    },
  });
  return response.data;
};

export const getChecklistsForCard = async (cardId) => {
  const res = await client.get(`/cards/${cardId}/checklists`);
  return res.data;
};

export const updateChecklistItem = async (cardId, checklistId, itemId, state) => {
  return client.put(
    `/cards/${cardId}/checklist/${checklistId}/checkItem/${itemId}`,
    null,
    { params: { state } }
  );
};

export const addChecklistItem = async (checklistId, name) => {
  const res = await client.post(
    `/checklists/${checklistId}/checkItems`,
    null,
    { params: { name } }
  );
  return res.data;
};

export const createChecklist = async (cardId, name) => {
  const res = await client.post("/checklists", null, {
    params: {
      idCard: cardId,
      name,
    },
  });
  return res.data;
};


