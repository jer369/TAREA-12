export declare class UsersService {
    private users;
    getUsersPagination(page: any, limit: any, search: any, orderBy: any, orderDir: any): {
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
