/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { useStore } from "./store";
import Header from "./components/Header";
import WorldMap from "./components/WorldMap";
import ThreeCanvas from "./components/ThreeCanvas";
import VocabularyCard from "./components/VocabularyCard";
import RewardsModal from "./components/RewardsModal";
import RewardUnlockNotification from "./components/RewardUnlockNotification";
import { Map, Sparkles, Compass, Lightbulb } from "lucide-react";

export default function App() {
  const { activeCategory, setCategory, currentWord, checkLoginStreak } = useStore();

  React.useEffect(() => {
    checkLoginStreak();
  }, [checkLoginStreak]);

  return (
    <div className="relative w-screen h-screen overflow-hidden select-none bg-slate-50 font-sans">
      
      {/* 2D MAIN HEADER OVERLAY (Progress tracker & global settings) */}
      <Header />

      {/* REWARDS MODAL AND UNLOCK NOTIFICATION OVERLAYS */}
      <RewardsModal />
      <RewardUnlockNotification />

      {/* RENDER CATEGORY LEVEL VIEW OR DASHBOARD MAP */}
      {activeCategory === null ? (
        /* World Map Selection Board */
        <WorldMap />
      ) : (
        /* 3D Scene Exploration View */
        <div className="relative w-full h-full">
          
          {/* 3D Canvas Ground Scenery */}
          <ThreeCanvas />

          {/* LEFT-BOTTOM NAVIGATION: Cute Back to Map Button */}
          <div className="absolute bottom-6 left-6 z-20 pointer-events-auto">
            <button
              onClick={() => setCategory(null)}
              className="group flex items-center gap-3 bg-white text-slate-800 font-black px-6 py-4 rounded-[28px] shadow-[0_8px_0_#D1D5DB] border-2 border-slate-100 transition-all transform hover:scale-110 active:scale-95 active:translate-y-2 active:shadow-none text-base md:text-lg hover:-rotate-1 animate-bounce-slow"
              style={{ animationDuration: '4s' }}
              title="Quay lại Bản đồ"
            >
              <span className="text-2xl group-hover:scale-125 transition-transform">🗺️</span>
              <span className="uppercase tracking-wider">Bản Đồ</span>
            </button>
          </div>

          {/* BOTTOM FLOATING TIPS BAR (Fades out when a word card occupies the bottom center space) */}
          {!currentWord && (
            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 z-20 w-fit max-w-sm md:max-w-md px-6 py-4 bg-white border-2 border-slate-200 rounded-[32px] shadow-[0_8px_0_#D1D5DB] pointer-events-none flex items-center gap-3 animate-float">
              <div className="bg-[#FFDD00]/20 p-2.5 rounded-2xl text-[#FFAA00]">
                <Lightbulb className="w-5 h-5 animate-pulse" />
              </div>
              <div className="text-xs md:text-sm text-slate-705 font-bold leading-snug">
                <p className="text-emerald-800 font-black text-sm mb-0.5 uppercase tracking-wide">🧠 Bí kíp cho bé! 👆</p>
                <p className="font-semibold text-slate-500">
                  Hãy nhấn giữ chuột để xoay xoay đổi góc nhìn, rồi nhấp vào các bạn thú/trái cây nhé!
                </p>
              </div>
            </div>
          )}

          {/* VOCABULARY DETAILED CARD INTERACTIVE OVERLAY */}
          <VocabularyCard />

          {/* MINI SCENE BACKGROUND SOUND EFFECTS */}
          <div className="absolute bottom-6 right-6 z-20 pointer-events-none text-right hidden md:block select-none bg-white border border-slate-100 shadow-[0_4px_0_#E5E7EB] py-2 px-4 rounded-2xl">
            <p className="text-[9px] uppercase font-black text-slate-400 tracking-wider">Đang xem</p>
            <p className="text-xs font-black text-indigo-650 flex items-center gap-1.5 justify-end">
              <span className="inline-block w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
              {activeCategory === "garden" ? "🍎 Vườn Trái Cây" : activeCategory === "pet" ? "🐶 Nhà Thú Cưng" : "🐠 Đại Dương"}
            </p>
          </div>

        </div>
      )}

    </div>
  );
}
