/**
 * State management module
 * Encapsulates all application state
 */

// Best streak is saved per quiz, since each quiz has its own path
const BEST_STREAK_KEY = `ezquiz-best-streak:${window.location.pathname}`;

// Same for the context (hint) visibility
const CONTEXT_KEY = `ezquiz-context-hidden:${window.location.pathname}`;

class State {
  constructor() {
    this.selectedCategories = [];
    this.currentQuestion = null;
    this.questionNumber = 0;
    this.showingResult = false;
    this.score = 0;
    this.answered = 0;
    this.streak = 0;
    this.bestStreak = Number(localStorage.getItem(BEST_STREAK_KEY)) || 0;
    this.contextHidden = localStorage.getItem(CONTEXT_KEY) === "true";
  }

  selectCategories(categories) {
    this.selectedCategories = [...categories];
  }

  setQuestion(question) {
    this.currentQuestion = question;
    this.questionNumber++;
    this.showingResult = false;
  }

  markShowingResult() {
    this.showingResult = true;
  }

  recordAnswer(isCorrect) {
    this.answered++;
    if (isCorrect) {
      this.score++;
      this.streak++;
      if (this.streak > this.bestStreak) {
        this.bestStreak = this.streak;
        localStorage.setItem(BEST_STREAK_KEY, String(this.bestStreak));
      }
    } else {
      this.streak = 0;
    }
  }

  toggleContext() {
    this.contextHidden = !this.contextHidden;
    localStorage.setItem(CONTEXT_KEY, String(this.contextHidden));
  }

  reset() {
    this.selectedCategories = [];
    this.currentQuestion = null;
    this.questionNumber = 0;
    this.showingResult = false;
    this.score = 0;
    this.answered = 0;
    this.streak = 0;
  }
}

export const state = new State();
