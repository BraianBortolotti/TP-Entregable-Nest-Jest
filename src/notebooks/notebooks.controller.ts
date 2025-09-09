// notebooks.controller.ts
import {
  Controller,
  Get,
  Post,
  Body,
  HttpException,
  HttpStatus,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { Notebook } from './entities/notebook.entity';

@Controller('notebooks')
export class NotebooksController {
  constructor(private readonly notebooksService: NotebooksService) {}

  @Get(':id') 
  async findOne(@Param('id') id: string): Promise<Notebook> {
    try {
      return await this.notebooksService.findOne(+id);
    } catch (error) {
      throw new HttpException(
        'Notebook not found',
        HttpStatus.NOT_FOUND,
      );
    }
  }

  @Put(':id') 
  async update(@Param('id') id: string, @Body() updateNotebookDto: any) {
    try {
      return await this.notebooksService.update(+id, updateNotebookDto);
    } catch (error) {
      throw new HttpException(
        'Error updating notebook',
        HttpStatus.BAD_REQUEST,
      );
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      return await this.notebooksService.remove(+id);
    } catch (error) {
      throw new HttpException(
        'Error deleting notebook',
        HttpStatus.BAD_REQUEST,
      );
    }
  }


  @Get()
  async findAll(): Promise<Notebook[]> {
    try {
      return await this.notebooksService.findAll();
    } catch (error) {
      throw new HttpException(
        'Error retrieving notebooks',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Post()
  async create(@Body() createNotebookDto: CreateNotebookDto): Promise<Notebook> {
    try {
      return await this.notebooksService.create(createNotebookDto);
    } catch (error) {
      throw new HttpException(
        'Error creating notebook',
        HttpStatus.BAD_REQUEST,
      );
    }
  }
}