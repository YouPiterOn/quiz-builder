import {
  Body,
  Controller,
  DefaultValuePipe,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  Query,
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
      example: {
        data: [{ id: 1, title: 'Math Basics', questionCount: 2 }],
        total: 12,
        page: 1,
        limit: 10,
        totalPages: 2,
      },
    },
  })
  @Get()
  findAll(
    @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
    @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
  ): Promise<{
    data: Array<{ id: number; title: string; questionCount: number }>;
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  }> {
    const normalizedLimit = Math.min(Math.max(limit, 1), 100);
    return this.quizzesService.findAll(page < 1 ? 1 : page, normalizedLimit);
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
