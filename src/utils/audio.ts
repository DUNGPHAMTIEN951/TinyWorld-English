/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Sound effects generated synthesized via Web Audio API to prevent CORS or network failures.
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    // Standard AudioContext initialization
    audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
  }
  if (audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

export const playPopSound = (enabled: boolean) => {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  // Pitch sweep for a cute pop/bubble sound
  osc.type = "sine";
  osc.frequency.setValueAtTime(150, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(800, ctx.currentTime + 0.1);

  gainNode.gain.setValueAtTime(0.15, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.12);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.12);
};

export const playSparkleSound = (enabled: boolean) => {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const time = ctx.currentTime;
  
  // Create a magical two-tone chime (arpeggio)
  const notes = [587.33, 880.00, 1174.66]; // D5, A5, D6 (magical open scale)
  
  notes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();
    
    osc.connect(gainNode);
    gainNode.connect(ctx.destination);
    
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, time + i * 0.08);
    
    gainNode.gain.setValueAtTime(0, time);
    gainNode.gain.linearRampToValueAtTime(0.08, time + i * 0.08 + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, time + i * 0.08 + 0.4);
    
    osc.start(time + i * 0.08);
    osc.stop(time + i * 0.08 + 0.45);
  });
};

export const playClickSound = (enabled: boolean) => {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.type = "sine";
  osc.frequency.setValueAtTime(600, ctx.currentTime);
  osc.frequency.setValueAtTime(300, ctx.currentTime + 0.02);

  gainNode.gain.setValueAtTime(0.05, ctx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.04);

  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.05);
};

// Cute speech synthesizer wrapping the Web Speech API
export const speakEnglish = (text: string, enabled: boolean) => {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  
  // Cancel any ongoing speaking to avoid overlapping speech
  window.speechSynthesis.cancel();
  
  if (!enabled) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  
  // Pitch and rate adjusted for engaging preschool child friendly tone
  utterance.pitch = 1.3; // Higher voice pitch
  utterance.rate = 0.85; // Slightly slower speed so kids can capture phonetic sounds

  // Find a nice female or child-sounding English voice if available
  const voices = window.speechSynthesis.getVoices();
  const premiumVoice = voices.find(v => 
    v.lang.startsWith("en-") && 
    (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Samantha") || v.name.includes("Zira"))
  );
  if (premiumVoice) {
    utterance.voice = premiumVoice;
  }

  window.speechSynthesis.speak(utterance);
};

// --- SYNTHESIZED BACKGROUND AMBIENT SOUND MANAGER ---
let whiteNoiseBuffer: AudioBuffer | null = null;

function getWhiteNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (whiteNoiseBuffer) return whiteNoiseBuffer;
  const bufferSize = ctx.sampleRate * 2; // 2 seconds of noise
  whiteNoiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = whiteNoiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  return whiteNoiseBuffer;
}

let activeAmbient: {
  category: string;
  gainNode: GainNode;
  sources: any[];
  intervals: any[];
} | null = null;

export const startAmbientSound = (category: string, enabled: boolean) => {
  if (typeof window === "undefined") return;
  
  // If the same category is already playing, do nothing
  if (activeAmbient && activeAmbient.category === category) {
    if (!enabled) {
      stopAmbientSound();
    }
    return;
  }

  // Stop current ambient sound first
  stopAmbientSound();
  
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  
  const mainGain = ctx.createGain();
  mainGain.gain.setValueAtTime(0.001, ctx.currentTime);
  mainGain.connect(ctx.destination);
  
  // Fade-in: ramp gain from 0.001 to 1.0 over 1.5 seconds under linear-to-exponential curve
  mainGain.gain.exponentialRampToValueAtTime(1.0, ctx.currentTime + 1.5);
  
  const sources: any[] = [];
  const intervals: any[] = [];

  if (category === "garden") {
    // 1. Gentle rustle wind
    const wind = ctx.createBufferSource();
    wind.buffer = getWhiteNoiseBuffer(ctx);
    wind.loop = true;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(350, ctx.currentTime);
    
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.008, ctx.currentTime);
    
    wind.connect(filter);
    filter.connect(windGain);
    windGain.connect(mainGain);
    
    wind.start();
    sources.push(wind);
    
    // 2. Procedural happy bird tweets
    const chirp = () => {
      const osc = ctx.createOscillator();
      const chirpGain = ctx.createGain();
      osc.connect(chirpGain);
      chirpGain.connect(mainGain);
      
      const startTime = ctx.currentTime;
      const duration = 0.12 + Math.random() * 0.15;
      
      osc.type = "sine";
      const startFreq = 2300 + Math.random() * 600;
      const endFreq = startFreq + 1200 + Math.random() * 400;
      
      osc.frequency.setValueAtTime(startFreq, startTime);
      osc.frequency.exponentialRampToValueAtTime(endFreq, startTime + duration);
      
      chirpGain.gain.setValueAtTime(0.001, startTime);
      chirpGain.gain.linearRampToValueAtTime(0.025, startTime + 0.02);
      chirpGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    chirp();
    const interval = setInterval(() => {
      if (Math.random() > 0.25) {
        chirp();
        if (Math.random() > 0.5) {
          setTimeout(chirp, 250 + Math.random() * 250);
        }
      }
    }, 2800);
    intervals.push(interval);
  }
  
  else if (category === "sea") {
    // White noise filtered waves rushing in / pulling back slowly
    const waves = ctx.createBufferSource();
    waves.buffer = getWhiteNoiseBuffer(ctx);
    waves.loop = true;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.2;
    filter.frequency.setValueAtTime(400, ctx.currentTime);
    
    const wavesGain = ctx.createGain();
    wavesGain.gain.setValueAtTime(0.015, ctx.currentTime);
    
    waves.connect(filter);
    filter.connect(wavesGain);
    wavesGain.connect(mainGain);
    
    // Wave LFO sweeps waves up and down over 7.5 seconds
    const waveLfo = ctx.createOscillator();
    waveLfo.type = "sine";
    waveLfo.frequency.setValueAtTime(0.13, ctx.currentTime);
    
    const lfoGain = ctx.createGain();
    lfoGain.gain.setValueAtTime(220, ctx.currentTime);
    
    waveLfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    
    // Smooth volume modulation linked to wave swelling
    const volLfoGain = ctx.createGain();
    volLfoGain.gain.setValueAtTime(0.012, ctx.currentTime);
    waveLfo.connect(volLfoGain);
    volLfoGain.connect(wavesGain.gain);
    
    waves.start();
    waveLfo.start();
    sources.push(waves, waveLfo);
  }
  
  else if (category === "pet") {
    // A soft pet-purring engine rumble and warm, idle chimes (like relaxing pet nursery music)
    const basePurr = ctx.createOscillator();
    basePurr.type = "sine";
    basePurr.frequency.setValueAtTime(45, ctx.currentTime);
    
    const purrGain = ctx.createGain();
    purrGain.gain.setValueAtTime(0.05, ctx.currentTime);
    
    const purrMod = ctx.createOscillator();
    purrMod.type = "sine";
    purrMod.frequency.setValueAtTime(20, ctx.currentTime);
    
    const purrModGain = ctx.createGain();
    purrModGain.gain.setValueAtTime(0.02, ctx.currentTime);
    
    purrMod.connect(purrModGain);
    purrModGain.connect(purrGain.gain);
    
    basePurr.connect(purrGain);
    purrGain.connect(mainGain);
    
    basePurr.start();
    purrMod.start();
    sources.push(basePurr, purrMod);
    
    // Lullaby music box scale
    const pentatonic = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25];
    const playChime = () => {
      const osc = ctx.createOscillator();
      const chimeGain = ctx.createGain();
      
      osc.connect(chimeGain);
      chimeGain.connect(mainGain);
      
      osc.type = "triangle";
      const note = pentatonic[Math.floor(Math.random() * pentatonic.length)];
      
      const startTime = ctx.currentTime;
      const duration = 1.8 + Math.random() * 1.5;
      
      osc.frequency.setValueAtTime(note, startTime);
      
      chimeGain.gain.setValueAtTime(0.001, startTime);
      chimeGain.gain.linearRampToValueAtTime(0.015, startTime + 0.08);
      chimeGain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    playChime();
    const interval = setInterval(() => {
      if (Math.random() > 0.3) {
        playChime();
      }
    }, 4200);
    intervals.push(interval);
  }
  
  else if (category === "animals") {
    // Jungle savanna whispering breeze and crickets
    const wind = ctx.createBufferSource();
    wind.buffer = getWhiteNoiseBuffer(ctx);
    wind.loop = true;
    
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.Q.value = 1.8;
    filter.frequency.setValueAtTime(550, ctx.currentTime);
    
    // Slow wind frequency fluctuations
    const breezeLfo = ctx.createOscillator();
    breezeLfo.type = "sine";
    breezeLfo.frequency.setValueAtTime(0.07, ctx.currentTime);
    
    const breezeGain = ctx.createGain();
    breezeGain.gain.setValueAtTime(120, ctx.currentTime);
    
    breezeLfo.connect(breezeGain);
    breezeGain.connect(filter.frequency);
    
    const windGain = ctx.createGain();
    windGain.gain.setValueAtTime(0.006, ctx.currentTime);
    
    wind.connect(filter);
    filter.connect(windGain);
    windGain.connect(mainGain);
    
    wind.start();
    breezeLfo.start();
    sources.push(wind, breezeLfo);
    
    // Savannah crickets chirping
    const playCrickets = () => {
      const startTime = ctx.currentTime;
      const duration = 0.35 + Math.random() * 0.4;
      
      const osc = ctx.createOscillator();
      const cGain = ctx.createGain();
      osc.connect(cGain);
      cGain.connect(mainGain);
      
      osc.type = "sine";
      const freq = 4000 + Math.random() * 500;
      osc.frequency.setValueAtTime(freq, startTime);
      
      const rate = 38;
      const pulses = Math.floor(duration * rate);
      cGain.gain.setValueAtTime(0, startTime);
      
      for (let i = 0; i < pulses; i++) {
        const pTime = startTime + (i / rate);
        cGain.gain.setValueAtTime(0.004, pTime);
        cGain.gain.setValueAtTime(0, pTime + 0.012);
      }
      
      osc.start(startTime);
      osc.stop(startTime + duration);
    };
    
    playCrickets();
    const interval = setInterval(() => {
      if (Math.random() > 0.35) {
        playCrickets();
      }
    }, 3200);
    intervals.push(interval);
  }

  activeAmbient = {
    category,
    gainNode: mainGain,
    sources,
    intervals
  };
};

export const stopAmbientSound = () => {
  if (typeof window === "undefined" || !activeAmbient) return;
  
  const { gainNode, sources, intervals } = activeAmbient;
  activeAmbient = null;
  
  // Clear intervals immediately
  intervals.forEach(clearInterval);
  
  const ctx = getAudioContext();
  if (ctx) {
    try {
      gainNode.gain.cancelScheduledValues(ctx.currentTime);
      gainNode.gain.setValueAtTime(gainNode.gain.value, ctx.currentTime);
      // Fade-out: ramp gain down over 1.2 seconds exponentially
      gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    } catch (e) {
      gainNode.gain.value = 0;
    }
  } else {
    gainNode.gain.value = 0;
  }
  
  // Disconnect & stop after fade out finishes
  setTimeout(() => {
    sources.forEach(src => {
      try {
        src.stop();
      } catch (e) {}
      try {
        src.disconnect();
      } catch (e) {}
    });
    try {
      gainNode.disconnect();
    } catch (e) {}
  }, 1300);
};

