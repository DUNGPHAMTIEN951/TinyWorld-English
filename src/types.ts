/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface VocabularyWord {
  id: string;
  word: string;
  meaning: string;
  pronunciation: string;
  example: string;
  translation: string;
  category: "garden" | "pet" | "sea" | "animals";
  color: string;
  emoji: string;
  position: [number, number, number];
  scale: [number, number, number] | number;
}

export type ExploreCategory = "garden" | "pet" | "sea" | "animals";

export interface AppState {
  currentWord: VocabularyWord | null;
  learnedWordIds: string[];
  stars: number;
  soundEnabled: boolean;
  activeCategory: ExploreCategory | null; // null represents the World Map
  viewingMap: boolean;
  
  // Rewards & Gamification
  rewardsModalOpen: boolean;
  showUnlockNotification: boolean;
  hasSeenChestUnlock: boolean;
  
  // Settings & Customization
  challengeEnabled: boolean;
  loginStreak: number;
  lastLoginDate: string | null;
  
  // Actions
  selectWord: (word: VocabularyWord) => void;
  closeWordCard: () => void;
  learnWord: (wordId: string) => void;
  toggleSound: () => void;
  toggleChallenge: () => void;
  setCategory: (category: ExploreCategory | null) => void;
  addStar: (amount: number) => void;
  resetProgress: () => void;
  setRewardsModalOpen: (open: boolean) => void;
  setShowUnlockNotification: (show: boolean) => void;
  setSeenChestUnlock: (seen: boolean) => void;
  checkLoginStreak: () => void;
}
