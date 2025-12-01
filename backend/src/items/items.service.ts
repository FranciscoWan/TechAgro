import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Item } from './item.entity';

const api = 'http://localhost:3000/items';

@Injectable()
    export class ItemsService {
    constructor(
        @InjectRepository(Item)
        private repo: Repository<Item>,
    ) {}

    findAll(page = 1, limit = 10) {
    return this.repo.findAndCount({
        skip: (page - 1) * limit,
        take: limit,
        order: { id: 'ASC' },
    }).then(([data, total]) => ({
        data,
        total,
        page,
        lastPage: Math.ceil(total / limit),
    }));
    }

    findOne(id: number) {
        return this.repo.findOneBy({ id });
    }

    async create(data: { name: string }) {
        const item = this.repo.create(data);
        return this.repo.save(item);
    }

    async update(id: number, data: Partial<Item>) {
        await this.repo.update(id, data);
        return this.repo.findOneBy({ id });
    }

    delete(id: number) {
        return this.repo.delete(id);
    }
}