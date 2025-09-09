import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksController } from './notebooks.controller';
import { NotebooksService } from './notebooks.service';
import { CreateNotebookDto } from './dto/create-notebook.dto';
import { UpdateNotebookDto } from './dto/update-notebook.dto';
import { HttpException } from '@nestjs/common';
import { Notebook } from './entities/notebook.entity';
import { UpdateResult } from 'typeorm';


describe('NotebooksController', () => {
  let controller!: NotebooksController;
  let service! : NotebooksService;

  const mockService = {
     findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };
  

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [NotebooksController],
      providers: [
        {
          provide: NotebooksService,
          useValue: mockService,
        },
      ],
    }).compile();

    controller = module.get<NotebooksController>(NotebooksController);
    service = module.get<NotebooksService>(NotebooksService);
  });

  it('debería estar definido', () => {
    expect(controller).toBeDefined();
  });


// ------------------- findAll -------------------
  it('findAll debería devolver notebooks', async () => {
    const notebooks = [{ id: 1, title: 'Nota 1', content: 'Contenido' }];
    jest.spyOn(service, 'findAll').mockResolvedValueOnce(notebooks as any);

    const result = await controller.findAll();
    expect(result).toEqual(notebooks);
  });

  it('findAll debería lanzar INTERNAL_SERVER_ERROR', async () => {
    jest.spyOn(service, 'findAll').mockRejectedValueOnce(new Error('fail'));
    await expect(controller.findAll()).rejects.toThrow(HttpException);
  });

  // ------------------- findOne -------------------
  it('findOne debería devolver un notebook', async () => {
    const notebook = { id: 1, title: 'Nota', content: 'Texto' } as Notebook;
    jest.spyOn(service, 'findOne').mockResolvedValueOnce(notebook);

    const result = await controller.findOne('1');
    expect(result).toEqual(notebook);
  });

  it('findOne debería lanzar NOT_FOUND', async () => {
    jest.spyOn(service, 'findOne').mockRejectedValueOnce(new Error('fail'));
    await expect(controller.findOne('999')).rejects.toThrowError('Notebook not found');
  });

  // ------------------- create -------------------
  it('create debería crear un notebook', async () => {
  const dto: CreateNotebookDto = { title: 'Test', content: 'Contenido' };
  const notebook = { id: 1, ...dto } as Notebook;

  // Mockear service.create
  jest.spyOn(service, 'create').mockResolvedValueOnce(notebook);

  const result = await controller.create(dto);
  expect(result).toEqual(notebook);
});

it('create debería lanzar BAD_REQUEST si falla', async () => {
  const dto: CreateNotebookDto = { title: 'Test', content: 'Contenido' };

  jest.spyOn(service, 'create').mockRejectedValueOnce(new Error('fail'));

  await expect(controller.create(dto)).rejects.toThrowError('Error creating notebook');
});

  // ------------------- update -------------------
  it('update debería modificar un notebook', async () => {
    const dto: UpdateNotebookDto = { title: 'Actualizado' };
    const updateResult = { id: 1, ...dto } as Notebook;
    jest.spyOn(service, 'update').mockResolvedValueOnce(updateResult);

    const result = await controller.update('1', dto);
    expect(result).toEqual(updateResult)
  });

  it('update debería lanzar BAD_REQUEST', async () => {
    const dto: UpdateNotebookDto = { title: 'Actualizado' };
    jest.spyOn(service, 'update').mockRejectedValueOnce(new Error('fail'));
    await expect(controller.update('1', dto)).rejects.toThrowError('Error updating notebook');
  });

  // ------------------- remove -------------------
  it('remove debería eliminar un notebook', async () => {
    jest.spyOn(service, 'remove').mockResolvedValueOnce({ affected: 1 } as any);

    const result = await controller.remove('1');
    expect(result).toEqual({ affected: 1 });
  });

  it('remove debería lanzar BAD_REQUEST', async () => {
    jest.spyOn(service, 'remove').mockRejectedValueOnce(new Error('fail'));
    await expect(controller.remove('1')).rejects.toThrowError('Error deleting notebook');
  });

});