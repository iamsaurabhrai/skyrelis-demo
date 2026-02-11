import { IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class CreateEventDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  actionType!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(80)
  toolName!: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(2000)
  payload!: string;
}
