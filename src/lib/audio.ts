import type { Locale } from "../types";

const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;

interface SpeakOptions {
  onEnd?: () => void;
  onError?: () => void;
}

export const speak = (message: string, locale: Locale, options: SpeakOptions = {}) => {
  if (!canSpeak()) return undefined;
  try {
    const utterance = new SpeechSynthesisUtterance(message);
    utterance.lang = locale === "te" ? "te-IN" : "en-IN";
    utterance.rate = 0.86;
    utterance.pitch = 1.12;
    utterance.onend = options.onEnd ?? null;
    utterance.onerror = options.onError ?? null;
    window.speechSynthesis.resume();
    window.speechSynthesis.speak(utterance);
    window.setTimeout(() => window.speechSynthesis.resume(), 0);
    return utterance;
  } catch {
    options.onError?.();
    return undefined;
  }
};

export const stopSpeech = () => {
  if (!canSpeak()) return;
  window.speechSynthesis.cancel();
};

export const isSpeechActive = () => {
  if (!canSpeak()) return false;
  return window.speechSynthesis.speaking || window.speechSynthesis.pending;
};

export const playTone = (kind: "correct" | "wrong" | "coin") => {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;
  const context = new AudioContextClass();
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const frequencies = kind === "correct" ? [523, 659, 784] : kind === "coin" ? [880, 1174] : [220, 196];
  oscillator.type = kind === "wrong" ? "triangle" : "sine";
  oscillator.connect(gain);
  gain.connect(context.destination);
  gain.gain.setValueAtTime(0.08, context.currentTime);
  frequencies.forEach((frequency, index) => {
    oscillator.frequency.setValueAtTime(frequency, context.currentTime + index * 0.09);
  });
  gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.34);
  oscillator.start();
  oscillator.stop(context.currentTime + 0.36);
};

declare global {
  interface Window {
    webkitAudioContext?: typeof AudioContext;
  }
}
