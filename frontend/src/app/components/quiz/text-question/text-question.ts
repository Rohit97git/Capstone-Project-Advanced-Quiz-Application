import { Component } from '@angular/core';
import { QuizService } from '../../../services/quiz-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './text-question.html',
  styleUrl: './text-question.css',
})
export class TextQuestion {
  constructor(private quizService: QuizService) {}

  get question() {
    const quiz = this.quizService.currentQuiz;
    const index = this.quizService.currentQuestionIndex;

    if (!quiz || index < 0 || index >= quiz.questions.length) {
      return null;
    }

    return quiz.questions[index];
  }

  get answer(): string {
    if (!this.question) return '';
    return this.quizService.getAnswer(this.question.id);
  }

  saveAnswer(value: string) {
    if (!this.question) return;
    this.quizService.saveAnswer(this.question.id, value);
  }
}
