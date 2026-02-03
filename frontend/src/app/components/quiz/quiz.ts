import { Component, OnInit, OnDestroy } from '@angular/core';
import { QuizService } from '../../services/quiz-service';
import { CommonModule } from '@angular/common';
import { Question } from './question/question';
import { Results } from '../results/results';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-quiz',
  standalone: true,
  imports: [CommonModule, Question, Results],
  templateUrl: './quiz.html',
  styleUrl: './quiz.css',
})
export class QuizComponent implements OnInit, OnDestroy {
  result: any = null;
  private timerSub?: Subscription;
  constructor(private quizService: QuizService) {}

  get quizActive(): boolean {
    return this.quizService.quizActive;
  }

  get currentIndex(): number {
    return this.quizService.currentQuestionIndex;
  }

  get questions() {
    return this.quizService.currentQuiz?.questions || [];
  }

  get timeLeft$() {
    return this.quizService.timeLeft$;
  }

  ngOnInit() {
    this.timerSub = this.quizService.timeLeft$.subscribe((time) => {
      console.log('Timer:', time);

      if (time === 0 && !this.result) {
        console.log('Auto Finishing result');
        this.finishQuiz();
      }
    });
  }

  ngOnDestroy() {
    this.timerSub?.unsubscribe();
  }

  next() {
    this.quizService.nextQuestion();
  }

  prev() {
    this.quizService.prevQuestion();
  }

  resetQuiz() {
    this.quizService.resetAnswers();
  }

  finishQuiz() {
    this.result = this.quizService.calculateResult();
    console.log('Result:', this.result);
    setTimeout(() => {
      this.quizService.finishQuiz();
    });
  }
}
