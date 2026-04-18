export interface User {
  phoneNumber: string;
  avatar: string;
  nickname: string;
  tier: string;
  haveList: string[]; // Array of Card IDs
  wishList: string[]; // Array of Card IDs
  likedCardIds: string[]; // Array of Card IDs for likes
  likedAlbumIds: string[]; // Array of Album IDs for likes
  lastVoteTime?: number; // Timestamp
  lastVotedId?: string; // ID of the card voted for today
  totalLikes: number;
  streakDays: number;
  totalDays: number;
  lastActionDate?: string; // YYYY-MM-DD in Beijing Time
}

export interface Album {
  id: string;
  eraId: string; // Group albums by era
  versionName: string; // e.g., "Standard", "Limited"
  title: string;
  releaseDate: string;
  price: number;
  sales: number;
  globalHeat: number;
  inclusions: string[]; // e.g., ["Photocards", "Postcards", "Stickers"]
  coverImage: string;
  configImage: string;
}

export interface Card {
  id: string;
  albumId: string;
  setName: string; // e.g., "PB Ver.", "Limited"
  memberName: string;
  cardName: string;
  image: string;
  wantedHeat: number;
  totalHeat: number;
  todayHeat: number;
}

export type Tier = '🌱' | '🌿' | '☘️' | '🍀' | '💎';

export const TIER_MAP: { [key: string]: Tier } = {
  'Novice': '🌱',
  'Collector': '🌿',
  'Expert': '☘️',
  'Master': '🍀',
  'God': '💎'
};
