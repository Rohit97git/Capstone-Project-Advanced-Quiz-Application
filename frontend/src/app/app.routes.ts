import { Routes } from '@angular/router';
import { QuizComponent } from './components/quiz/quiz';
import { QuizSelectionComponent } from './components/quiz-selection/quiz-selection';
export const routes: Routes = [
  { path: '', component: QuizSelectionComponent },
  { path: 'quiz/:id', component: QuizComponent },
];
