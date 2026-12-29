/**
 * Results view module
 * Handles display of answer feedback and explanations
 */

import { renderTextDiff } from '../diff.js';
import { state } from '../state.js';

const submitBtn = document.getElementById('submit-btn');
const questionContainer = document.getElementById('question-container');
const resultContainer = document.getElementById('result-container');

/**
 * Escape HTML special characters
 * @param {string} text - Text to escape
 * @returns {string} Escaped text
 */
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = String(text == null ? '' : text);
  return div.innerHTML;
}

/**
 * Display the result of an answer submission
 * @param {Object} data - Result data from API
 * @param {boolean} data.correct - Whether answer was correct
 * @param {string} data.submitted_answer - User's answer
 * @param {string} data.correct_answer - Correct answer
 * @param {Object} data.explanation - Explanation object with type and value
 */
export function showResult(data) {
  questionContainer.classList.add('hidden');
  resultContainer.classList.remove('hidden');
  submitBtn.textContent = 'Next Question (Enter)';
  
  const isCorrect = data.correct;
  const bgColor = isCorrect ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30';
  const textColor = isCorrect ? 'text-green-800 dark:text-green-300' : 'text-red-800 dark:text-red-300';
  const borderColor = isCorrect ? 'border-green-500 dark:border-green-600' : 'border-red-500 dark:border-red-600';
  const icon = isCorrect ? '✓' : '✗';
  const message = isCorrect ? 'Correct!' : 'Incorrect';
  
  let explanationHtml = '';
  
  if (data.explanation) {
    const exp = data.explanation;
    const reason = exp.value
      ? `<p class="text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> ${escapeHtml(exp.value)}</p>`
      : '';
    
    if (exp.type === "text_diff") {
      // The letter diff only helps when the answer was wrong
      const diff = isCorrect
        ? ''
        : renderTextDiff(data.submitted_answer, data.correct_answer);
      
      if (diff || reason) {
        explanationHtml = `
          <div class="bg-gray-50 dark:bg-gray-700 border-l-4 border-gray-400 dark:border-gray-500 p-4">
            ${diff}
            ${reason ? `<p class="${diff ? 'mt-3 ' : ''}text-sm text-gray-700 dark:text-gray-300"><strong>Why:</strong> ${escapeHtml(exp.value)}</p>` : ''}
          </div>
        `;
      }
    } else if (exp.type === "text") {
      explanationHtml = `<div class="bg-blue-50 dark:bg-blue-900/30 border-l-4 border-blue-500 dark:border-blue-600 p-4"><p class="text-gray-700 dark:text-gray-300"><strong>Explanation:</strong> ${escapeHtml(exp.value)}</p></div>`;
    }
  }
  
  const correctBlock = isCorrect ? `
    <div class="${bgColor} border-l-4 ${borderColor} p-4 mb-4">
      <div class="flex items-center">
        <span class="text-2xl mr-3">${icon}</span>
        <div>
          <p class="font-bold ${textColor} text-lg">${message}</p>
           <p class="text-gray-600 dark:text-gray-400 mt-1">Correct answer: <span class="font-semibold">${data.correct_answer}</span></p>
        </div>
      </div>
    </div>
  ` : '';

  resultContainer.innerHTML = `
    ${correctBlock}
    ${explanationHtml}
    <div class="mt-4 text-sm text-gray-500 dark:text-gray-400 text-center">Press Enter to continue</div>
  `;
  
  // Blur focus to prevent double submission
  if (document.activeElement) {
    document.activeElement.blur();
  }
}
