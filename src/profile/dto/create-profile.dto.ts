import { IsNotEmpty, IsOptional, IsString, MinLength } from "class-validator";

export class CreateProfileDto {

      @IsString()
      @IsNotEmpty()
      @MinLength(6)
      firstName: string;

      @IsString()
      @IsNotEmpty()
      @MinLength(6)
      lastName: string;

      @IsString()
      @IsOptional()
      avatarUrl?: string;

      @IsString()
      @IsOptional()
      bio?: string;
}
