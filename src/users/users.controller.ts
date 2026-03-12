import { Controller, Get, Query } from '@nestjs/common';
import { UsersService } from './users.service';
import { PaginationQueryDto } from './dto/pagination-query.dto';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('Users')
@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get('list/pagination')
  getUsersPagination(@Query() query: PaginationQueryDto) {
    return this.usersService.getUsersPagination(
      Number(query.page) || 1,
      Number(query.limit) || 10,
      query.search || '',
      query.orderBy || 'id',
      query.orderDir || 'DESC'
    );
  }
}