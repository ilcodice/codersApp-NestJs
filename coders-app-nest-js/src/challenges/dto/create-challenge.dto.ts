import { IsNotEmpty, IsString } from 'class-validator';

export class CreateChallengeDto {
  @IsNotEmpty()
  @IsString()
  title: string;

  @IsString()
  category: string;

  @IsString()
  description: string;

  @IsString()
  difficulty: string;

  @IsNotEmpty()
  manager: string; // ID of the manager
}
