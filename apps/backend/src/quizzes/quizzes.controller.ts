import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseIntPipe,
  Post,
} from '@nestjs/common';
import {
  ApiCreatedResponse,
  ApiNoContentResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
} from '@nestjs/swagger';
import { CreateQuizDto } from './dto/create-quiz.dto';
import { Quiz } from './entities/quiz.entity';
import { QuizzesService } from './quizzes.service';

@ApiTags('Quizzes')
@Controller('quizzes')
export class QuizzesController {
  constructor(private readonly quizzesService: QuizzesService) {}

  @ApiOperation({ summary: 'Create a new quiz' })
  @ApiCreatedResponse({ type: Quiz })
  @Post()
  create(@Body() createQuizDto: CreateQuizDto): Promise<Quiz> {
    return this.quizzesService.create(createQuizDto);
  }

  @ApiOperation({ summary: 'List quizzes with title and question count' })
  @ApiOkResponse({
    schema: {
      example: [{ id: 1, title: 'Math Basics', questionCount: 2 }],
    },
  })
  @Get()
  findAll(): Promise<Array<{ id: number; title: string; questionCount: number }>> {
    return this.quizzesService.findAll();
  }

  @ApiOperation({ summary: 'Get full quiz details by id' })
  @ApiOkResponse({ type: Quiz })
  @ApiNotFoundResponse({ description: 'Quiz not found' })
  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number): Promise<Quiz> {
    return this.quizzesService.findOne(id);
  }

  @ApiOperation({ summary: 'Delete a quiz by id' })
  @ApiNoContentResponse({ description: 'Quiz deleted' })
  @ApiNotFoundResponse({ description: 'Quiz not found' })
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id', ParseIntPipe) id: number): Promise<void> {
    await this.quizzesService.remove(id);
  }
}
