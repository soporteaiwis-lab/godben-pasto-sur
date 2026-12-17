// ============================================================
// Trello API Integration Service
// ============================================================
// Docs: https://developer.atlassian.com/cloud/trello/rest/
//
// Prerequisites:
//   1. Create a Trello Power-Up or use a personal API key:
//      https://trello.com/power-ups/admin
//   2. Set these environment variables in .env.local:
//      TRELLO_API_KEY=<your-api-key>
//      TRELLO_TOKEN=<your-oauth-token>
//      TRELLO_BOARD_GODBEN=<board-id-for-godben>
//      TRELLO_BOARD_PASTO_SUR=<board-id-for-pasto-sur>
// ============================================================

const BASE_URL = "https://api.trello.com/1";

export interface TrelloCard {
  id?: string;
  name: string;
  desc?: string;
  idList: string;
  due?: string;
  labels?: { color: string; name: string }[];
}

export interface TrelloList {
  id: string;
  name: string;
  cards: TrelloCard[];
}

export interface TrelloBoard {
  id: string;
  name: string;
  lists: TrelloList[];
}

/**
 * Fetch all boards the authenticated user has access to.
 * TODO: Implement with real API call.
 */
export async function getBoards(): Promise<TrelloBoard[]> {
  // const res = await fetch(\`\${BASE_URL}/members/me/boards?key=\${API_KEY}&token=\${TOKEN}\`);
  // return res.json();
  console.warn("[trelloService] getBoards() — stub, returning empty array.");
  return [];
}

/**
 * Fetch all cards from a specific board list.
 * TODO: Implement with real API call.
 */
export async function getCards(listId: string): Promise<TrelloCard[]> {
  console.warn(\`[trelloService] getCards(\${listId}) — stub, returning empty array.\`);
  return [];
}

/**
 * Create a new card in a Trello list.
 * TODO: Implement with real API call.
 */
export async function createCard(
  listId: string,
  card: Omit<TrelloCard, "id" | "idList">
): Promise<TrelloCard | null> {
  console.warn(\`[trelloService] createCard(\${listId}) — stub, not creating.\`);
  return null;
}

/**
 * Move a card to a different list (e.g. "Pendiente" → "En Progreso").
 * TODO: Implement with real API call.
 */
export async function moveCard(cardId: string, newListId: string): Promise<void> {
  console.warn(\`[trelloService] moveCard(\${cardId}, \${newListId}) — stub.\`);
}
