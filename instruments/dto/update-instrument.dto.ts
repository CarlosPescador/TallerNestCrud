import { IsString, IsNumber, IsPositive, IsOptional } from 'class-validator';

export class UpdateInstrumentDto {
  @IsOptional()
  @IsString()
  nombre?: string;

  @IsOptional()
  @IsString()
  tipo?: string;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  precio?: number;

  @IsOptional()
  @IsNumber()
  @IsPositive()
  stock?: number;
}