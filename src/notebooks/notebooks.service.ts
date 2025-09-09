// notebooks.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Notebook } from './entities/notebook.entity';
import { CreateNotebookDto } from './dto/create-notebook.dto';

@Injectable()
export class NotebooksService {
  constructor(
  @InjectRepository(Notebook)
  private readonly notebookRepo: Repository<Notebook>,
  ) {}

async findOne(id: number): Promise<Notebook> {
  const notebook = await this.notebookRepo.findOne({ where: { id } });
  if (!notebook) {
    throw new Error(`Notebook with id ${id} not found`);
  }
  return notebook;
}

async update(id: number, dto: Partial<CreateNotebookDto>): Promise<Notebook> {
  await this.notebookRepo.update(id, dto);
  const updated = await this.notebookRepo.findOne({ where: { id } });
  if (!updated) {
    throw new Error(`Notebook with id ${id} not found after update`);
  }
  return updated;
}

async remove(id: number) {
  const result = await this.notebookRepo.delete(id);
  return result;
}
 

  async findAll(): Promise<Notebook[]> {
    return this.notebookRepo.find();
  }

  async create(dto: CreateNotebookDto): Promise<Notebook> {
    const notebook = this.notebookRepo.create(dto);
    return this.notebookRepo.save(notebook);
  }
}