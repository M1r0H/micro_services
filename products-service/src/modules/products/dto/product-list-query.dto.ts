import { IsNumber, IsOptional, IsPositive, Max } from 'class-validator';
import { Transform } from 'class-transformer';

export class ProductListQueryDto {
  @IsNumber()
  @IsOptional()
  @IsPositive()
  @Transform(({ obj, key }) => Number(obj[key]))
  public readonly page?: number;

  @IsNumber()
  @IsOptional()
  @IsPositive()
  @Max(25)
  @Transform(({ obj, key }) => Number(obj[key]))
  public readonly perPage?: number;
}
