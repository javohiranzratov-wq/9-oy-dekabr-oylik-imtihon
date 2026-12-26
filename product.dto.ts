import { IsIn, IsInt, IsOptional, IsString, Min, MinLength } from 'class-validator';

export type ProductCategory = 'phone' | 'laptop' | 'accessory';

export class CreateProductDto {
  @IsString()
  @MinLength(3)
  name: string;

  @IsInt()
  @Min(1000)
  price: number;

  @IsIn(['phone', 'laptop', 'accessory'])
  category: ProductCategory;
}

export class UpdateProductDto {
  @IsOptional()
  @IsString()
  @MinLength(3)
  name?: string;

  @IsOptional()
  @IsInt()
  @Min(1000)
  price?: number;

  @IsOptional()
  @IsIn(['phone', 'laptop', 'accessory'])
  category?: ProductCategory;
}

export class ChangeStockDto {
  @IsInt()
  amount: number;
}