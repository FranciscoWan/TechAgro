import { Body, Controller, Delete, Get, Param, Post, Put, Query } from '@nestjs/common';
import { ItemsService } from './items.service';

@Controller('items')
export class ItemsController {
    constructor(private service: ItemsService) {}

    @Get()
    findAll(
    @Query('page') page: string = '1',
    @Query('limit') limit: string = '10'
    ) {
        return this.service.findAll(Number(page), Number(limit));
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.service.findOne(Number(id));
    }

    @Post()
    create(@Body() body) {
        return this.service.create(body);
    }

    @Put(':id')
    update(@Param('id') id: string, @Body() body) {
        return this.service.update(Number(id), body);
    }

    @Delete(':id')
    delete(@Param('id') id: string) {
        return this.service.delete(Number(id));
    }
}

