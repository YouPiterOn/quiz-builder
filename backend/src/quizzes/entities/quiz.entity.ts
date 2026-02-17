import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { QuizQuestion } from './quiz-question.entity';

@Entity()
export class Quiz {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @OneToMany(() => QuizQuestion, (question) => question.quiz, {
    cascade: true,
    eager: true,
  })
  questions: QuizQuestion[];
}
