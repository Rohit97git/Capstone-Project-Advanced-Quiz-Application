import { Component } from '@angular/core';
import { QuizService } from '../../../services/quiz-service';
import { CommonModule } from '@angular/common';
import { McqQuestion } from '../mcq-question/mcq-question';
import { TextQuestion } from '../text-question/text-question';
@Component({
  selector: 'app-question',
  standalone: true,
  imports: [CommonModule, McqQuestion, TextQuestion],
  templateUrl: './question.html',
  styleUrl: './question.css',
})
export class Question {
  constructor(private quizService: QuizService) {}

  get quiz() {
    return this.quizService.currentQuiz;
  }

  get index(): number {
    return this.quizService.currentQuestionIndex;
  }

  get question() {
    return this.quiz?.questions[this.index];
  }

  saveAnswer(value: string) {
    if (!this.question) return;
    this.quizService.saveAnswer(this.question.id, value);
  }

  getAnswer(): string {
    if (!this.question) return '';
    return this.quizService.getAnswer(this.question.id);
  }
}
