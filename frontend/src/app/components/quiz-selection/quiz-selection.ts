import { Component, OnInit } from '@angular/core';
import { QuizService } from '../../services/quiz-service';
import { CommonModule } from '@angular/common';
import { NgZone } from '@angular/core';
import { QuizModel } from '../../models/quiz.model';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { interval, Subscription, take } from 'rxjs';

@Component({
  selector: 'app-quiz-selection',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './quiz-selection.html',
  styleUrl: './quiz-selection.css',
})
export class QuizSelectionComponent implements OnInit {
  categories: string[] = [];
  selectedCategory = new FormControl('');
  allQuizzes: QuizModel[] = [];
  quizzes: QuizModel[] = [];
  selectedQuiz!: number;

  showCountDown = false;
  countdown = 3;
  private countDownTimer: any;
  private countdownSub?: Subscription;

  constructor(
    private quizService: QuizService,
    private router: Router,
    private ngZone: NgZone,
  ) {}

  get quizActive(): boolean {
    return this.quizService.quizActive;
  }

  ngOnInit() {
    this.quizService.getQuizzes().subscribe((data) => {
      this.allQuizzes = data;
      this.categories = [...new Set(data.map((q) => q.category))];
    });

    this.selectedCategory.valueChanges.subscribe((cat) => {
      this.quizzes = this.allQuizzes.filter((q) => q.category === cat);
    });
  }

  filterQuizzes() {
    this.quizzes = this.allQuizzes.filter((q) => q.category === this.selectedCategory.value);

    this.selectedQuiz = undefined as any;
  }

  startQuiz(quiz: QuizModel) {
    this.selectedCategory.disable();
    this.showCountDown = true;
    this.countdown = 3;

    this.countdownSub?.unsubscribe();

    this.countdownSub = interval(1000)
      .pipe(take(3))
      .subscribe((step) => {
        this.countdown = 3 - (step + 1);

        if (this.countdown === 0) {
          this.showCountDown = false;

          this.quizService.startQuiz(quiz);

          this.router.navigate(['/quiz', quiz.id]);
        }
      });
  }

  enableCategorySelectiom() {
    this.selectedCategory.enable();
  }
}
