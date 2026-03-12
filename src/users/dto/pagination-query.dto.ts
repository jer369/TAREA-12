import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsIn, IsNumber } from 'class-validator';
import { Type } from 'class-transformer';

export class PaginationQueryDto {

  @ApiPropertyOptional({ default: 1 })
  @IsOptional()
  @Type(() => Number)
  @IsNumber()
  page?: number;

  @ApiPropertyOptional({ default: 10, enum: [5,10,15,20] })
  @IsOptional()
  @Type(() => Number)
  @IsIn([5,10,15,20])
  limit?: number;

  @ApiPropertyOptional()
  @IsOptional()
  search?: string;

  @ApiPropertyOptional({ default: 'id', enum: ['id','username','status'] })
  @IsOptional()
  @IsIn(['id','username','status'])
  orderBy?: string;

  @ApiPropertyOptional({ default: 'DESC', enum: ['ASC','DESC'] })
  @IsOptional()
  @IsIn(['ASC','DESC'])
  orderDir?: string;
}