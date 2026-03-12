"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
let UsersService = class UsersService {
    constructor() {
        this.users = [
            { id: 1, username: 'tobi', status: 'active' },
            { id: 2, username: 'madara', status: 'active' },
            { id: 3, username: 'drago', status: 'inactive' },
            { id: 4, username: 'lufi', status: 'active' },
            { id: 5, username: 'zorro', status: 'inactive' },
            { id: 6, username: 'jakiro', status: 'active' },
        ];
    }
    getUsersPagination(page, limit, search, orderBy, orderDir) {
        let data = [...this.users];
        if (search) {
            data = data.filter(user => user.username.toLowerCase().includes(search.toLowerCase()));
        }
        data.sort((a, b) => {
            if (orderDir === 'ASC') {
                return a[orderBy] > b[orderBy] ? 1 : -1;
            }
            else {
                return a[orderBy] < b[orderBy] ? 1 : -1;
            }
        });
        const total = data.length;
        const pages = Math.ceil(total / limit);
        const start = (page - 1) * limit;
        const end = start + limit;
        const result = data.slice(start, end);
        return {
            total,
            page,
            pages,
            data: result,
        };
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)()
], UsersService);
//# sourceMappingURL=users.service.js.map