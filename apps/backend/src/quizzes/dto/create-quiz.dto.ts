import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsString,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { QuestionType } from '../entities/question-type.enum';

export class CreateQuizQuestionDto {
  @ApiProperty({ example: 'What is 2 + 2?' })
  @IsString()
  @IsNotEmpty()
  text: string;

  @ApiProperty({ enum: QuestionType, example: QuestionType.BOOLEAN })
  @IsEnum(QuestionType)
  type: QuestionType;

  @ApiProperty({
    required: false,
    type: [String],
    example: ['Option A', 'Option B', 'Option C'],
    description: 'Required when type is checkbox',
  })
  @ValidateIf(
    (question: CreateQuizQuestionDto) =>
      question.type === QuestionType.CHECKBOX,
  )
  @IsArray()
  @ArrayMinSize(2)
  @IsString({ each: true })
  options?: string[];
}

export class CreateQuizDto {
  @ApiProperty({ example: 'Math Basics' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    type: [CreateQuizQuestionDto],
    example: [
      { text: 'The sky is blue.', type: QuestionType.BOOLEAN },
      { text: 'What is your name?', type: QuestionType.INPUT },
      {
        text: 'Select prime numbers',
        type: QuestionType.CHECKBOX,
        options: ['2', '4', '7'],
      },
    ],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateQuizQuestionDto)
  questions: CreateQuizQuestionDto[];
}
