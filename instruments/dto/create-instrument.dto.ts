import { IsString, IsNumber, IsPositive } from 'class-validator';

export class CreateInstrumentDto {
  @IsString()
  nombre: string;

  @IsString()
  tipo: string;

  @IsNumber()
  @IsPositive()
  precio: number;

  @IsNumber()
  @IsPositive()
  stock: number;
}