/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { create } from "zustand";
import { AppState, VocabularyWord, ExploreCategory } from "./types";
import { playPopSound, playSparkleSound, playClickSound, speakEnglish, startAmbientSound, stopAmbientSound } from "./utils/audio";

export const VOCABULARY_DATA: VocabularyWord[] = [
  // --- FRUIT GARDEN AREA ---
  {
    id: "apple",
    word: "Apple",
    meaning: "Quả táo",
    pronunciation: "/ˈæpl/",
    example: "The red apple is sweet!",
    translation: "Quả táo màu đỏ này ngọt lắm!",
    category: "garden",
    color: "#EF4444", // Vibrant Red
    emoji: "🍎",
    position: [-2, 0.4, 1],
    scale: 0.8
  },
  {
    id: "orange",
    word: "Orange",
    meaning: "Quả cam",
    pronunciation: "/ˈɒrɪndʒ/",
    example: "I drink orange juice every morning.",
    translation: "Tớ uống nước cam ép mỗi buổi sáng.",
    category: "garden",
    color: "#F97316", // Bright Orange
    emoji: "🍊",
    position: [0, 0.4, 1.2],
    scale: 0.85
  },
  {
    id: "banana",
    word: "Banana",
    meaning: "Quả chuối",
    pronunciation: "/bəˈnænə/",
    example: "Bananas are yellow and delicious.",
    translation: "Chuối có màu vàng và quả thực rất ngon.",
    category: "garden",
    color: "#ECC94B", // Yellow
    emoji: "🍌",
    position: [2, 0.4, 0.8],
    scale: 0.95
  },
  {
    id: "grapes",
    word: "Grapes",
    meaning: "Quả nho",
    pronunciation: "/ɡreɪps/",
    example: "Look at the purple grapes on the vine!",
    translation: "Hãy nhìn những trái nho tím trên giàn kìa!",
    category: "garden",
    color: "#8B5CF6", // Purple
    emoji: "🍇",
    position: [-1, 0.35, -1],
    scale: 0.75
  },
  {
    id: "strawberry",
    word: "Strawberry",
    meaning: "Quả dâu tây",
    pronunciation: "/ˈstrɔːbəri/",
    example: "Strawberries are red with tiny seeds.",
    translation: "Dâu tây có màu đỏ cùng những hạt nhỏ li ti.",
    category: "garden",
    color: "#EC4899", // Pinkish Red
    emoji: "🍓",
    position: [1.2, 0.35, -1.2],
    scale: 0.8
  },

  // --- PET HOUSE AREA ---
  {
    id: "cat",
    word: "Cat",
    meaning: "Con mèo",
    pronunciation: "/kæt/",
    example: "The cute cat says 'Meow'!",
    translation: "Chú mèo con dễ thương kêu 'Meo meo'!",
    category: "pet",
    color: "#F59E0B", // Golden Orange
    emoji: "🐱",
    position: [-2, 0.5, 0.8],
    scale: 0.9
  },
  {
    id: "dog",
    word: "Dog",
    meaning: "Con chó",
    pronunciation: "/dɒɡ/",
    example: "The little dog wags its tail.",
    translation: "Chú chó nhỏ đang vẫy chiếc đuôi của mình.",
    category: "pet",
    color: "#854D0E", // Brown
    emoji: "🐶",
    position: [0, 0.45, 1.2],
    scale: 0.9
  },
  {
    id: "rabbit",
    word: "Rabbit",
    meaning: "Con thỏ",
    pronunciation: "/ˈræbɪt/",
    example: "The white rabbit hops up and down.",
    translation: "Chú thỏ trắng nhảy lò cò lên xuống.",
    category: "pet",
    color: "#E2E8F0", // Soft Gray / White
    emoji: "🐰",
    position: [2, 0.45, 0.8],
    scale: 0.85
  },
  {
    id: "bear",
    word: "Bear",
    meaning: "Con gấu",
    pronunciation: "/beər/",
    example: "The big brown bear likes honey.",
    translation: "Chú gấu nâu lớn rất thích ăn mật ong.",
    category: "pet",
    color: "#78350F", // Dark brown
    emoji: "🐻",
    position: [-1.2, 0.6, -1.2],
    scale: 1.1
  },
  {
    id: "pig",
    word: "Pig",
    meaning: "Con heo",
    pronunciation: "/pɪɡ/",
    example: "The pink pig rolls in the mud.",
    translation: "Chú heo hồng thích lăn lộn trong vũng bùn.",
    category: "pet",
    color: "#F472B6", // Sweet Pink
    emoji: "🐷",
    position: [1.2, 0.5, -1],
    scale: 0.9
  },

  // --- OCEAN / SEA WORLD ---
  {
    id: "fish",
    word: "Fish",
    meaning: "Con cá",
    pronunciation: "/fɪʃ/",
    example: "The blue fish swims in the water.",
    translation: "Chú cá xanh đang bơi dưới làn nước mát.",
    category: "sea",
    color: "#06B6D4", // Cyan
    emoji: "🐟",
    position: [-2, 0.5, 1],
    scale: 0.85
  },
  {
    id: "crab",
    word: "Con cua",
    meaning: "Con cua",
    pronunciation: "/kræb/",
    example: "The red crab walks sideways on the sand.",
    translation: "Chú cua đỏ đang bò ngang trên bãi cát.",
    category: "sea",
    color: "#EF4444", // Coral Red
    emoji: "🦀",
    position: [0.1, 0.25, 1.2],
    scale: 0.8
  },
  {
    id: "starfish",
    word: "Starfish",
    meaning: "Sao biển",
    pronunciation: "/ˈstɑːfɪʃ/",
    example: "The happy starfish has five arms.",
    translation: "Bạn sao biển hạnh phúc có năm chiếc cánh.",
    category: "sea",
    color: "#FB7185", // Amber/Gold or pinkish
    emoji: "⭐",
    position: [2, 0.15, 0.7],
    scale: 0.8
  },
  {
    id: "whale",
    word: "Whale",
    meaning: "Cá voi",
    pronunciation: "/weɪl/",
    example: "The big whale sprays water up high!",
    translation: "Chú cá voi khổng lồ phun nước lên thật cao!",
    category: "sea",
    color: "#3B82F6", // Oceanic Blue
    emoji: "🐳",
    position: [-1, 0.7, -1.2],
    scale: 1.3
  },
  {
    id: "octopus",
    word: "Octopus",
    meaning: "Con bạch tuộc",
    pronunciation: "/ˈɒktəpʊs/",
    example: "The purple octopus has eight wiggly legs.",
    translation: "Bạn bạch tuộc tím có tám cái chân ngoằn ngoèo.",
    category: "sea",
    color: "#D946EF", // Orchid Purple
    emoji: "🐙",
    position: [1.2, 0.45, -1],
    scale: 0.95
  },
  
  // --- WILD ANIMALS AREA ---
  {
    id: "lion",
    word: "Lion",
    meaning: "Con sư tử",
    pronunciation: "/ˈlaɪən/",
    example: "The brave lion roars loudly!",
    translation: "Chú sư tử dũng cảm gầm thật to!",
    category: "animals",
    color: "#F59E0B", // Golden Yellow
    emoji: "🦁",
    position: [-1.8, 0.5, 1],
    scale: 1.05
  },
  {
    id: "elephant",
    word: "Elephant",
    meaning: "Con voi",
    pronunciation: "/ˈelɪfənt/",
    example: "The big elephant has a long trunk.",
    translation: "Chú voi to lớn có chiếc vòi thật dài.",
    category: "animals",
    color: "#64748B", // Slate Blue-Grey
    emoji: "🐘",
    position: [0, 0.6, -1.2],
    scale: 1.2
  },
  {
    id: "monkey",
    word: "Monkey",
    meaning: "Con khỉ",
    pronunciation: "/ˈmʌŋki/",
    example: "The funny monkey climbs trees quickly.",
    translation: "Chú khỉ lém lỉnh leo cây rất nhanh nhẹn.",
    category: "animals",
    color: "#B45309", // Warm amber brown
    emoji: "🐒",
    position: [1.8, 0.55, 0.8],
    scale: 0.85
  },
  {
    id: "zebra",
    word: "Zebra",
    meaning: "Ngựa vằn",
    pronunciation: "/ˈzebrə/",
    example: "The zebra has beautiful black and white stripes.",
    translation: "Chú ngựa vằn có sọc đen và trắng tuyệt đẹp.",
    category: "animals",
    color: "#1E293B", // Deep slate black
    emoji: "🦓",
    position: [-1.2, 0.5, -0.8],
    scale: 0.95
  },
  {
    id: "giraffe",
    word: "Giraffe",
    meaning: "Hươu cao cổ",
    pronunciation: "/dʒəˈrɑːf/",
    example: "The tall giraffe eats delicious green leaves.",
    translation: "Bạn hươu cao cổ cao kều ăn lá xanh ngon lành.",
    category: "animals",
    color: "#D97706", // Giraffe Gold
    emoji: "🦒",
    position: [1.2, 0.8, 1.2],
    scale: 1.15
  }
];

export const useStore = create<AppState>((set, get) => ({
  currentWord: null,
  learnedWordIds: [],
  stars: 12, // Start with a few cute stars
  soundEnabled: true,
  activeCategory: null, // Initially in World Map
  viewingMap: true,
  rewardsModalOpen: false,
  showUnlockNotification: false,
  hasSeenChestUnlock: false,
  
  challengeEnabled: typeof window !== "undefined" && localStorage.getItem("s_challenge") === "true",
  loginStreak: typeof window !== "undefined" ? Number(localStorage.getItem("s_streak") || "1") : 1,
  lastLoginDate: typeof window !== "undefined" ? localStorage.getItem("s_last_login") : null,

  selectWord: (word: VocabularyWord) => {
    const { soundEnabled, learnedWordIds } = get();
    set({ currentWord: word });
    
    // Play sound of the word
    speakEnglish(word.word, soundEnabled);
    
    // If it's the first time learning this word, trigger milestone rewards!
    if (!learnedWordIds.includes(word.id)) {
      get().learnWord(word.id);
    } else {
      playPopSound(soundEnabled);
    }
  },

  closeWordCard: () => {
    const { soundEnabled } = get();
    playClickSound(soundEnabled);
    set({ currentWord: null });
  },

  learnWord: (wordId: string) => {
    const { soundEnabled, learnedWordIds } = get();
    const newLearned = [...learnedWordIds, wordId];
    
    set({ learnedWordIds: newLearned });
    
    // Award a glowing bonus star!
    get().addStar(2);
    
    // Play celebratory sparkle chime
    setTimeout(() => {
      playSparkleSound(soundEnabled);
    }, 400);
  },

  toggleSound: () => {
    const nextVal = !get().soundEnabled;
    const activeCat = get().activeCategory;
    set({ soundEnabled: nextVal });
    
    if (nextVal) {
      if (activeCat) {
        startAmbientSound(activeCat, true);
      }
      setTimeout(() => {
        playClickSound(true);
      }, 50);
    } else {
      stopAmbientSound();
    }
  },

  toggleChallenge: () => {
    const { soundEnabled } = get();
    playClickSound(soundEnabled);
    const nextVal = !get().challengeEnabled;
    set({ challengeEnabled: nextVal });
    if (typeof window !== "undefined") {
      localStorage.setItem("s_challenge", String(nextVal));
    }
  },

  setCategory: (category: ExploreCategory | null) => {
    const { soundEnabled } = get();
    playClickSound(soundEnabled);
    
    if (category) {
      startAmbientSound(category, soundEnabled);
    } else {
      stopAmbientSound();
    }

    set({ 
      activeCategory: category,
      viewingMap: category === null,
      currentWord: null // clear focus card on scene change
    });
  },

  addStar: (amount: number) => {
    set((state) => {
      const nextStars = state.stars + amount;
      const nextScore = nextStars * 10;
      const willUnlock = nextScore >= 500 && !state.hasSeenChestUnlock;
      
      return { 
        stars: nextStars,
        showUnlockNotification: willUnlock ? true : state.showUnlockNotification,
        hasSeenChestUnlock: willUnlock ? true : state.hasSeenChestUnlock
      };
    });
  },

  resetProgress: () => {
    const { soundEnabled } = get();
    playClickSound(soundEnabled);
    stopAmbientSound();
    if (typeof window !== "undefined") {
      localStorage.removeItem("s_challenge");
      localStorage.removeItem("s_streak");
      localStorage.removeItem("s_last_login");
    }
    set({
      stars: 0,
      learnedWordIds: [],
      currentWord: null,
      activeCategory: null,
      viewingMap: true,
      rewardsModalOpen: false,
      showUnlockNotification: false,
      hasSeenChestUnlock: false,
      challengeEnabled: false,
      loginStreak: 1,
      lastLoginDate: null
    });
  },

  setRewardsModalOpen: (open: boolean) => {
    const { soundEnabled } = get();
    playClickSound(soundEnabled);
    set({ rewardsModalOpen: open });
  },

  setShowUnlockNotification: (show: boolean) => {
    set({ showUnlockNotification: show });
  },

  setSeenChestUnlock: (seen: boolean) => {
    set({ hasSeenChestUnlock: seen });
  },

  checkLoginStreak: () => {
    if (typeof window === "undefined") return;
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
    const lastLogin = get().lastLoginDate;
    const currentStreak = get().loginStreak;

    if (!lastLogin) {
      set({ loginStreak: 1, lastLoginDate: todayStr });
      localStorage.setItem("s_streak", "1");
      localStorage.setItem("s_last_login", todayStr);
      return;
    }

    if (lastLogin === todayStr) {
      return;
    }

    const prevDate = new Date(lastLogin);
    const currDate = new Date(todayStr);
    
    const diffTime = currDate.getTime() - prevDate.getTime();
    const diffDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 1) {
      const nextStreak = currentStreak + 1;
      set({ loginStreak: nextStreak, lastLoginDate: todayStr });
      localStorage.setItem("s_streak", String(nextStreak));
      localStorage.setItem("s_last_login", todayStr);
      
      setTimeout(() => {
        get().addStar(1); // Give +10 points to start off
      }, 500);
    } else if (diffDays > 1) {
      set({ loginStreak: 1, lastLoginDate: todayStr });
      localStorage.setItem("s_streak", "1");
      localStorage.setItem("s_last_login", todayStr);
    }
  }
}));
