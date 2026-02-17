import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { Quiz } from './entities/quiz.entity';

@Injectable()
export class QuizzesService {
  constructor(
    @InjectRepository(Quiz)
    private readonly quizRepository: Repository<Quiz>,
  ) {}

  async create(createQuizDto: CreateQuizDto): Promise<Quiz> {
    const quiz = this.quizRepository.create({
      title: createQuizDto.title,
      questions: createQuizDto.questions.map((question) => ({
        text: question.text,
      })),
    });

    return this.quizRepository.save(quiz);
  }

  async findAll(): Promise<Array<{ id: number; title: string; questionCount: number }>> {
    const quizzes = await this.quizRepository.find();
    return quizzes.map((quiz) => ({
      id: quiz.id,
      title: quiz.title,
      questionCount: quiz.questions.length,
    }));
  }

  async findOne(id: number): Promise<Quiz> {
    const quiz = await this.quizRepository.findOne({ where: { id } });
    if (!quiz) {
      throw new NotFoundException(`Quiz with id ${id} not found`);
    }
    return quiz;
  }

  async remove(id: number): Promise<void> {
    const result = await this.quizRepository.delete(id);
    if (!result.affected) {
      throw new NotFoundException(`Quiz with id ${id} not found`);
    }
  }
}
