import { Type } from "class-transformer";
import { IsNotEmpty, IsString, MinLength, ValidateNested } from "class-validator";
import { CreateProfileDto } from "src/profile/dto/create-profile.dto";

export class CreateUserDto {


      @IsString()
      @IsNotEmpty()
      email: string;

      @IsString()
      @IsNotEmpty()
      @MinLength(6)
      password: string;

      @ValidateNested()
      @Type(() => CreateProfileDto)
      profileDto: CreateProfileDto
}
