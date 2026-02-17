import { ApiProperty } from '@nestjs/swagger';
import {
  ArrayMinSize,
  IsArray,
  IsNotEmpty,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';

export class CreateQuizQuestionDto {
  @ApiProperty({ example: 'What is 2 + 2?' })
  @IsString()
  @IsNotEmpty()
  text: string;
}

export class CreateQuizDto {
  @ApiProperty({ example: 'Math Basics' })
  @IsString()
  @IsNotEmpty()
  title: string;

  @ApiProperty({
    type: [CreateQuizQuestionDto],
    example: [{ text: 'What is 2 + 2?' }, { text: 'What is 3 + 5?' }],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => CreateQuizQuestionDto)
  questions: CreateQuizQuestionDto[];
}
