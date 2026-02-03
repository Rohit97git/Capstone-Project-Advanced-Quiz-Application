import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, interval, Subscription, BehaviorSubject } from 'rxjs';
import { QuizModel } from '../models/quiz.model';
import { environment } from '../../enviroments/environment';
import { title } from 'process';
@Injectable({
  providedIn: 'root',
})
export class QuizService {
  private baseUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  getQuizzes(): Observable<QuizModel[]> {
    return this.http.get<QuizModel[]>(`${this.baseUrl}/quizes`);
  }

  getQuizById(id: number): Observable<QuizModel> {
    return this.http.get<QuizModel>(`${this.baseUrl}/${id}`);
  }

  // Quiz State

  currentQuiz!: QuizModel;
  answers: { [questionId: number]: string } = {};

  currentQuestionIndex = 0;
  quizActive = false;
  quizFinished = false;

  // Timer

  private timerSub?: Subscription;
  private timeLeftSubject = new BehaviorSubject<number>(0);
  timeLeft$ = this.timeLeftSubject.asObservable();

  // Quiz Control

  startQuiz(quiz: QuizModel) {
    this.currentQuiz = quiz;
    this.answers = {};
    this.currentQuestionIndex = 0;
    this.quizActive = true;
    this.quizFinished = false;

    this.startTimer(quiz.maxTime);
  }

  finishQuiz() {
    this.quizActive = false;
    this.quizFinished = true;

    this.stopTimer();
  }

  resetAnswers() {
    if (!this.quizFinished) {
      this.answers = {};
    }
  }

  // Answers

  saveAnswer(questionId: number, value: string) {
    this.answers[questionId] = value;
  }

  getAnswer(questionId: number): string {
    return this.answers[questionId];
  }

  // Navigation

  nextQuestion() {
    if (this.currentQuestionIndex < this.currentQuiz.questions.length - 1) {
      this.currentQuestionIndex++;
    }
  }

  prevQuestion() {
    if (this.currentQuestionIndex > 0) {
      this.currentQuestionIndex--;
    }
  }

  // timerLogic

  private startTimer(duration: number) {
    this.timeLeftSubject.next(duration);

    this.timerSub?.unsubscribe();

    this.timerSub = interval(1000).subscribe(() => {
      const time = this.timeLeftSubject.value - 1;

      if (time <= 0) {
        this.timeLeftSubject.next(0);
        this.stopTimer();
      } else {
        this.timeLeftSubject.next(time);
      }
    });
  }

  private stopTimer() {
    this.timerSub?.unsubscribe();
  }

  // Calculate Result
  calculateResult() {
    let totalScore = 0;

    const details = this.currentQuiz.questions.map((q) => {
      const userAnswer = this.answers[q.id];
      let marksGained = 0;

      if (userAnswer === q.correctAnswer) {
        marksGained = q.marksIfCorrect;
      } else if (userAnswer) {
        marksGained = q.negativeMark;
      }

      totalScore += marksGained;

      return {
        questionId: q.id,
        title: q.title,
        correctAnswer: q.correctAnswer,
        userAnswer,
        marksGained,
      };
    });

    return {
      score: totalScore,
      maxScore: this.currentQuiz.maxScore,
      details,
    };
  }
}
