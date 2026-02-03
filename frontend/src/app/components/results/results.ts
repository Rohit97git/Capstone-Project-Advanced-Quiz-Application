import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { title } from 'process';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './results.html',
  styleUrl: './results.css',
})
export class Results {
  @Input() result!: {
    score: number;
    maxScore: number;
    details: {
      title: string;
      correctAnswer: string;
      userAnswer: string;
      marksGained: number;
    }[];
  };
}
