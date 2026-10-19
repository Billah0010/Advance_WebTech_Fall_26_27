
import {
  
  IsNotEmpty,
  IsNumber,
  IsInt,
  Min,
  
} from 'class-validator';

export class CreateProductsDto {
  
  @IsNotEmpty()
  name: string;

  
  @IsNotEmpty()
  category: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  price: number;

  @IsInt()
  @Min(0)
  quantity: number;
}


