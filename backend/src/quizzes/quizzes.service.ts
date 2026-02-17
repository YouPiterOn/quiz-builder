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
        type: question.type,
        options: question.options ?? null,
        answers: question.answers ?? null,
      })),
    });

    return this.quizRepository.save(quiz);
  }

  async findAll(
    page: number,
    limit: number,
  ): Promise<{
    data: Array<{ id: number; title: string; questionCount: number }>;
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const [quizzes, total] = await this.quizRepository.findAndCount({
      skip: (page - 1) * limit,
      take: limit,
      order: { id: 'DESC' },
    });

    return {
      data: quizzes.map((quiz) => ({
        id: quiz.id,
        title: quiz.title,
        questionCount: quiz.questions.length,
      })),
      total,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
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
