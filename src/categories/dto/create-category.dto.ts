import { ArrayNotEmpty, IsArray, IsNotEmpty, IsString } from "class-validator"

export class CreateCategoryDto {

      @IsString()
      @IsNotEmpty()
      name: string

      @IsString()
      @IsNotEmpty()
      description: string

      @IsArray()
      @ArrayNotEmpty()
      categoriesIds: number[]
}
