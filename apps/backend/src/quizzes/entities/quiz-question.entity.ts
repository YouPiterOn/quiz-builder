import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { QuestionType } from './question-type.enum';
import { Quiz } from './quiz.entity';

@Entity()
export class QuizQuestion {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  text: string;

  @Column({ type: 'text', default: QuestionType.INPUT })
  type: QuestionType;

  @Column('simple-json', { nullable: true })
  options?: string[] | null;

  @ManyToOne(() => Quiz, (quiz) => quiz.questions, { onDelete: 'CASCADE' })
  quiz: Quiz;
}
