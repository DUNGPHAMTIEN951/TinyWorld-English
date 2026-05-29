/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from "react";
import { useStore, VOCABULARY_DATA } from "../store";
import { VocabularyWord } from "../types";
import { Volume2, X, ChevronLeft, ChevronRight, Award, HelpCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { speakEnglish, playClickSound, playSparkleSound, playPopSound } from "../utils/audio";
import gsap from "gsap";

export default function VocabularyCard() {
  const { currentWord, closeWordCard, selectWord, soundEnabled, activeCategory, challengeEnabled, addStar } = useStore();
  const cardRef = useRef<HTMLDivElement>(null);
  const speakerRef = useRef<HTMLButtonElement>(null);

  // local game configurations
  const [activeTab, setActiveTab] = useState<"learn" | "quiz">("learn");
  const [quizOptions, setQuizOptions] = useState<VocabularyWord[]>([]);
  const [quizAnswered, setQuizAnswered] = useState(false);
  const [quizSelectedId, setQuizSelectedId] = useState<string | null>(null);
  const [quizSuccess, setQuizSuccess] = useState<boolean | null>(null);

  // Animate the card entry with a beautiful kids' style bounce using GSAP
  useEffect(() => {
    if (currentWord && cardRef.current) {
      // Scale bounce up
      gsap.fromTo(
        cardRef.current,
        { scale: 0.3, y: 150, opacity: 0, rotate: -5 },
        { 
          scale: 1, 
          y: 0, 
          opacity: 1, 
          rotate: 0,
          duration: 0.6, 
          ease: "elastic.out(1, 0.65)" 
        }
      );
    }
  }, [currentWord]);

  // Handle options generation when active tab switches to quiz, or when word changes
  const initQuiz = () => {
    if (!currentWord) return;
    
    // Automatically play word speech when starting the quiz
    speakEnglish(currentWord.word, soundEnabled);

    // Filter list to find distractors (other words) from any category
    const otherWords = VOCABULARY_DATA.filter(w => w.id !== currentWord.id);
    const shuffledOthers = [...otherWords].sort(() => 0.5 - Math.random());
    const distractors = shuffledOthers.slice(0, 3);
    
    // Combine correct response and randomly chosen distractors, and shuffle them
    const options = [currentWord, ...distractors].sort(() => 0.5 - Math.random());
    setQuizOptions(options);
    setQuizAnswered(false);
    setQuizSelectedId(null);
    setQuizSuccess(null);
  };

  useEffect(() => {
    if (activeTab === "quiz" && currentWord) {
      initQuiz();
    }
  }, [currentWord, activeTab]);

  if (!currentWord) return null;

  // Speak word
  const handlePronounce = () => {
    speakEnglish(currentWord.word, soundEnabled);
    
    // Wave ripple effect on speaker button using GSAP
    if (speakerRef.current) {
      gsap.fromTo(
        speakerRef.current,
        { scale: 1 },
        { scale: 1.2, duration: 0.15, yoyo: true, repeat: 1, ease: "power1.out" }
      );
    }
  };

  // Switch to next or previous word in the current category
  const getSiblings = () => {
    const categoryWords = VOCABULARY_DATA.filter(w => w.category === currentWord.category);
    const index = categoryWords.findIndex(w => w.id === currentWord.id);
    return {
      prev: categoryWords[index - 1] || categoryWords[categoryWords.length - 1],
      next: categoryWords[index + 1] || categoryWords[0]
    };
  };

  const traverseWord = (direction: "prev" | "next") => {
    const { prev, next } = getSiblings();
    const targetWord = direction === "prev" ? prev : next;
    playClickSound(soundEnabled);
    selectWord(targetWord);
    // Restart quiz screen if on quiz tab
    if (activeTab === "quiz") {
      setQuizAnswered(false);
      setQuizSelectedId(null);
      setQuizSuccess(null);
    }
  };

  const handleSelectQuizOption = (option: VocabularyWord) => {
    if (quizAnswered) return;

    setQuizSelectedId(option.id);
    setQuizAnswered(true);

    if (option.id === currentWord.id) {
      setQuizSuccess(true);
      playSparkleSound(soundEnabled);
      // Reward the child 3 bonus stars for answering the quiz correctly!
      addStar(3);
    } else {
      setQuizSuccess(false);
      playPopSound(soundEnabled);
    }
  };

  return (
    <div className="absolute inset-x-0 bottom-6 z-30 flex justify-center px-4 pointer-events-none">
      <div 
        ref={cardRef}
        className="w-full max-w-xl bg-white rounded-[40px] shadow-[0_16px_0_#D1D5DB] pointer-events-auto flex flex-col relative border-4"
        style={{ borderColor: currentWord.color }}
      >
        {/* Background gradient hint */}
        <div 
          className="absolute inset-0 opacity-5 pointer-events-none rounded-[36px]"
          style={{ backgroundColor: currentWord.color }}
        ></div>

        {/* TOP DECORATION HEADER */}
        <div className="flex justify-between items-center px-6 py-4 text-white rounded-t-[34px]" style={{ backgroundColor: currentWord.color }}>
          <div className="flex items-center gap-2">
            <span className="text-2xl">{currentWord.emoji}</span>
            <span className="font-extrabold uppercase tracking-[0.2em] text-xs">Smart Discovery • Thẻ từ vựng</span>
          </div>
          {/* Close button */}
          <button 
            onClick={closeWordCard}
            className="px-3.5 py-1.5 bg-black/20 hover:bg-black/40 rounded-full transition-colors text-white text-xs font-black uppercase tracking-wider flex items-center gap-1 active:scale-90"
          >
            <X className="w-3.5 h-3.5" />
            <span>Đóng</span>
          </button>
        </div>

        {/* CUTE TABS LIST SWITCHER */}
        <div className="flex bg-slate-100 rounded-2xl p-1 mx-6 mt-5 border border-slate-200">
          <button
            onClick={() => {
              playClickSound(soundEnabled);
              setActiveTab("learn");
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "learn"
                ? "bg-white text-slate-800 shadow-md border-b-2 border-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span>📖 Học Từ Vựng</span>
          </button>
          <button
            onClick={() => {
              playClickSound(soundEnabled);
              setActiveTab("quiz");
            }}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
              activeTab === "quiz"
                ? "bg-white text-slate-800 shadow-md border-b-2 border-slate-200"
                : "text-slate-500 hover:text-slate-700"
            }`}
          >
            <span>🧠 Trắc Nghiệm</span>
          </button>
        </div>

        {/* MAIN BODY CONTAINER */}
        <div className="p-6 md:p-8 flex flex-col items-center text-center gap-4">
          
          {activeTab === "learn" ? (
            /* --- LEARN TAB CONTENT --- */
            <>
              {/* Main word display (Artistic Flair representation) */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full mt-1">
                <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400">Vocabulary</span>
                  {challengeEnabled ? (
                    <div className="flex flex-col items-center sm:items-start">
                      <h1 className="text-4xl md:text-5xl font-black text-rose-500 bg-rose-50 border-4 border-dashed border-rose-300 px-5 py-1.5 rounded-2xl animate-pulse leading-none uppercase">
                        ❓❓❓
                      </h1>
                      <span className="text-[10px] text-rose-600 font-extrabold mt-1 uppercase tracking-wider">Thách thức: Đoán từ qua loa!</span>
                    </div>
                  ) : (
                    <>
                      <h1 className="text-5xl md:text-6xl font-black text-[#333] tracking-tight uppercase leading-none">
                        {currentWord.word}
                      </h1>
                      <p className="text-lg font-bold text-slate-400 font-mono mt-1">
                        {currentWord.pronunciation}
                      </p>
                    </>
                  )}
                </div>
                
                {/* Massive Green/Custom Clay Tone Speaker Button */}
                <button 
                  ref={speakerRef}
                  onClick={handlePronounce}
                  className="w-20 h-20 flex-shrink-0 bg-[#68C950] border-4 border-white hover:brightness-110 rounded-full shadow-[0_8px_0_#4D9A3A] hover:shadow-[0_4px_0_#4D9A3A] hover:translate-y-1 active:shadow-none active:translate-y-2 transition-all flex items-center justify-center text-white relative group cursor-pointer"
                  title="Nghe phát âm"
                >
                  <span className="text-3xl animate-pulse">🔊</span>
                </button>
              </div>

              {/* Sweet visual decorative dots */}
              <div className="flex gap-2.5 my-1">
                <div className="w-3.5 h-3.5 rounded-full bg-[#68C950] animate-bounce-slow"></div>
                <div className="w-3.5 h-3.5 rounded-full bg-yellow-400 animate-bounce-slow" style={{ animationDelay: '0.15s' }}></div>
                <div className="w-3.5 h-3.5 rounded-full bg-rose-450 animate-bounce-slow" style={{ animationDelay: '0.3s' }}></div>
              </div>

              <div className="w-full h-px bg-slate-100"></div>

              {/* Meaning / Translation */}
              <div className="bg-amber-50 rounded-2xl p-4 w-full border-2 border-dashed border-amber-200">
                <span className="text-[10px] font-black text-amber-600 uppercase tracking-[0.2em] block mb-1">Dịch nghĩa nghĩa tiếng Việt</span>
                <p className="text-2xl font-black text-amber-900 leading-none">
                  {currentWord.meaning}
                </p>
              </div>

              {/* Example Sentence Section */}
              <div className="bg-blue-50/70 border-2 border-blue-100/60 px-5 py-4 rounded-3xl w-full text-left">
                <span className="text-[10px] font-extrabold text-blue-600 uppercase tracking-[0.15em] block mb-1.5">Mẫu câu vui nhộn & Ví dụ</span>
                <p className="text-base font-extrabold text-indigo-950 italic">
                  "{challengeEnabled ? currentWord.example.replace(new RegExp(currentWord.word, "gi"), "____") : currentWord.example}"
                </p>
                <p className="text-sm font-bold text-slate-600 mt-1">
                  👉 {currentWord.translation}
                </p>
              </div>
            </>
          ) : (
            /* --- QUIZ TAB CONTENT --- */
            <div className="w-full flex flex-col items-center gap-4">
              <div className="bg-amber-50 rounded-2xl p-3.5 w-full border border-amber-200">
                <p className="text-xs font-black text-amber-700 uppercase tracking-wider mb-2">
                  👂 Hãy lắng nghe âm thanh và chọn đúng ảnh nhé!
                </p>
                
                {/* Large speaker button to repeat audio prompt */}
                <div className="flex items-center justify-center gap-3">
                  <button 
                    onClick={handlePronounce}
                    className="flex items-center gap-2 bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-110 text-white font-black py-2.5 px-6 rounded-full shadow-[0_4px_0_#C2410C] active:shadow-none active:translate-y-1 transition-all cursor-pointer"
                  >
                    <span>🔊 Phát Âm Lại</span>
                  </button>
                  
                  {/* Hidden identity word during active state */}
                  {quizAnswered && (
                    <span className="text-indigo-950 font-black text-lg bg-white border border-slate-200 px-3 py-1 rounded-xl">
                      {currentWord.word} ({currentWord.meaning})
                    </span>
                  )}
                </div>
              </div>

              {/* Grid 2x2 of emoji answers */}
              <div className="grid grid-cols-2 gap-4 w-full">
                {quizOptions.map((option) => {
                  const isSelected = quizSelectedId === option.id;
                  const isCorrect = option.id === currentWord.id;
                  
                  let btnStyle = "bg-white border-4 border-slate-200 hover:border-amber-300 shadow-[0_6px_0_#E2E8F0]";
                  if (quizAnswered) {
                    if (isCorrect) {
                      btnStyle = "bg-emerald-50 border-4 border-emerald-400 text-emerald-700 shadow-[0_6px_0_#10B981]";
                    } else if (isSelected && !isCorrect) {
                      btnStyle = "bg-rose-50 border-4 border-rose-400 text-rose-700 shadow-[0_6px_0_#F43F5E]";
                    } else {
                      btnStyle = "bg-slate-50 border-4 border-slate-100 text-slate-300 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={option.id}
                      disabled={quizAnswered}
                      onClick={() => handleSelectQuizOption(option)}
                      className={`h-24 md:h-28 rounded-3xl flex flex-col items-center justify-center transition-all ${
                        !quizAnswered ? "hover:scale-102 active:scale-95 cursor-pointer" : ""
                      } ${btnStyle}`}
                    >
                      <span className="text-4xl md:text-5xl">{option.emoji}</span>
                      
                      {/* Show texts under emojis after quiz has been answered */}
                      {quizAnswered && (
                        <span className="text-[10px] font-black uppercase mt-1">
                          {option.word}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Feedback Alert box */}
              {quizAnswered && (
                <div className={`flex items-center gap-3 p-4 rounded-2xl w-full text-left border-2 ${
                  quizSuccess 
                    ? "bg-emerald-50 border-emerald-100 text-emerald-800" 
                    : "bg-rose-50 border-rose-150 text-rose-800"
                }`}>
                  {quizSuccess ? (
                    <>
                      <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0 animate-bounce" />
                      <div>
                        <p className="text-sm font-black uppercase">Chính xác! Bé giỏi quá! 🎉</p>
                        <p className="text-xs font-bold text-emerald-600">Bé đã được cộng +3 Ngôi sao may mắn vào bảng vàng! ⭐</p>
                      </div>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-8 h-8 text-rose-500 flex-shrink-0 animate-pulse" />
                      <div className="flex-1">
                        <p className="text-sm font-black uppercase">Chưa đúng rồi! Bé thử lại nhé! ✨</p>
                        <p className="text-xs font-bold text-rose-600">Bấm nút "Thử Lại" hoặc phát âm loa để nghe thật kỹ nha!</p>
                      </div>
                      <button
                        onClick={() => {
                          playClickSound(soundEnabled);
                          setQuizAnswered(false);
                          setQuizSelectedId(null);
                          setQuizSuccess(null);
                        }}
                        className="bg-rose-500 text-white font-black text-xs px-3 py-1.5 rounded-xl hover:bg-rose-600 active:scale-95 transition-all cursor-pointer"
                      >
                        Thử Lại
                      </button>
                    </>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Swipe/Navigator Controls */}
          <div className="flex justify-between items-center w-full mt-2 pt-2 border-t border-slate-150">
            <button
              onClick={() => traverseWord("prev")}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-90"
            >
              <ChevronLeft className="w-4 h-4 stroke-[3]" />
              Trước
            </button>

            <div className="hidden sm:flex items-center gap-1.5 bg-yellow-105 px-3.5 py-1.5 rounded-2xl text-yellow-905 text-[10px] font-black shadow-[0_3px_0_#FEF3C7]">
              <Award className="w-3.5 h-3.5 fill-yellow-400 stroke-yellow-700" />
              <span>Chế độ trắc nghiệm: đúng +3 ★</span>
            </div>

            <button
              onClick={() => traverseWord("next")}
              className="flex items-center gap-1.5 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-2xl text-xs font-black uppercase tracking-wider transition-all active:scale-90"
            >
              Tiếp
              <ChevronRight className="w-4 h-4 stroke-[3]" />
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}
