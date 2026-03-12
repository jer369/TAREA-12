import { UsersService } from './users.service';
import { PaginationQueryDto } from './dto/pagination-query.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    getUsersPagination(query: PaginationQueryDto): {
        total: number;
        page: any;
        pages: number;
        data: {
            id: number;
            username: string;
            status: string;
        }[];
    };
}
