import { Injectable } from '@nestjs/common';

@Injectable()
export class UsersService {

  private users = [
    { id: 1, username: 'tobi', status: 'active' },
    { id: 2, username: 'madara', status: 'active' },
    { id: 3, username: 'drago', status: 'inactive' },
    { id: 4, username: 'lufi', status: 'active' },
    { id: 5, username: 'zorro', status: 'inactive' },
    { id: 6, username: 'jakiro', status: 'active' },
  ];

  getUsersPagination(page, limit, search, orderBy, orderDir) {

    let data = [...this.users];

    // 🔎 search
    if (search) {
      data = data.filter(user =>
        user.username.toLowerCase().includes(search.toLowerCase()),
      );
    }

    // 🔽 ordenar
    data.sort((a, b) => {
      if (orderDir === 'ASC') {
        return a[orderBy] > b[orderBy] ? 1 : -1;
      } else {
        return a[orderBy] < b[orderBy] ? 1 : -1;
      }
    });

    const total = data.length;
    const pages = Math.ceil(total / limit);

    // 📄 paginación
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
}