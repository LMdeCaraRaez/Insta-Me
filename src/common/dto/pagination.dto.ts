import { Transform, Type } from "class-transformer"
import { IsNumber, IsOptional, IsPositive, Min } from "class-validator"

export class PaginationDto {

      @IsNumber()
      @IsPositive()
      @Min(1)
      @IsOptional()
      @Type(() => Number)
      
      limit: number

      @IsNumber()
      @IsPositive()
      @IsOptional()
      @Type(() => Number)
      offset: number

}