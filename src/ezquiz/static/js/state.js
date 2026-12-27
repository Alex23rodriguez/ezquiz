/**
 * State management module
 * Encapsulates all application state
 */

class State {
  constructor() {
    this.selectedCategories = [];
    this.currentQuestion = null;
    this.questionNumber = 0;
    this.showingResult = false;
    this.score = 0;
    this.answered = 0;
    this.streak = 0;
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
    } else {
      this.streak = 0;
    }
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
