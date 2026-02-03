import { Component } from '@angular/core';
import { QuizService } from '../../../services/quiz-service';
import { CommonModule } from '@angular/common';
@Component({
  selector: 'app-mcq-question',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mcq-question.html',
  styleUrl: './mcq-question.css',
})
export class McqQuestion {
  constructor(private quizService: QuizService) {}

  get question() {
    const quiz = this.quizService.currentQuiz;
    const index = this.quizService.currentQuestionIndex;

    if (!quiz || index < 0 || index >= quiz.questions.length) {
      return null;
    }

    return quiz.questions[index];
  }

  select(option: string) {
    const q = this.quizService.currentQuiz.questions[this.quizService.currentQuestionIndex];
    this.quizService.saveAnswer(q.id, option);
  }
}
