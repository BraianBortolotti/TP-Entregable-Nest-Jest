import { Test, TestingModule } from '@nestjs/testing';
import { NotebooksService } from './notebooks.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Notebook } from './entities/notebook.entity';
import { Repository } from 'typeorm';

describe('NotebooksService', () => {
  let service: NotebooksService;
  let repo: Repository<Notebook>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        NotebooksService,
        {
          provide: getRepositoryToken(Notebook),
          useValue: {
            find: jest.fn(),
            findOne: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
            delete: jest.fn(),
            create: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<NotebooksService>(NotebooksService);
    repo = module.get<Repository<Notebook>>(getRepositoryToken(Notebook));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();

});

it('findAll debería devolver notebooks', async () => {
    const notebooks = [{ id: 1, title: 'Test', content: 'Contenido' }];
    jest.spyOn(repo, 'find').mockResolvedValueOnce(notebooks as any);

    const result = await service.findAll();
    expect(result).toEqual(notebooks);
    expect(repo.find).toHaveBeenCalled();
  });

  it('findAll debería lanzar error si repo falla', async () => {
    jest.spyOn(repo, 'find').mockRejectedValueOnce(new Error('fail'));

    await expect(service.findAll()).rejects.toThrow('fail');
  });

  // ------------------- findOne -------------------
  it('findOne debería devolver un notebook', async () => {
    const notebook = { id: 1, title: 'Test', content: 'Contenido' } as Notebook;
    jest.spyOn(repo, 'findOne').mockResolvedValueOnce(notebook);

    const result = await service.findOne(1);
    expect(result).toEqual(notebook);
    expect(repo.findOne).toHaveBeenCalledWith({ where: { id: 1 } });
  });

  it('findOne debería lanzar error si repo falla', async () => {
    jest.spyOn(repo, 'findOne').mockRejectedValueOnce(new Error('fail'));
    await expect(service.findOne(99)).rejects.toThrow('fail');
  });

  // ------------------- create -------------------
 it('create debería guardar un notebook', async () => {
  const dto = { title: 'Nuevo', content: 'Texto' };
  const notebook = { id: 1, ...dto } as Notebook;

  // Mockear create y save del repositorio
  repo.create = jest.fn().mockImplementation(dto => ({ ...dto }));
  repo.save = jest.fn().mockResolvedValueOnce(notebook);

  const result = await service.create(dto);

  expect(result).toEqual(notebook);
  expect(repo.save).toHaveBeenCalledWith(repo.create(dto));
});

it('create debería lanzar error si repo falla', async () => {
  const dto = { title: 'Nuevo', content: 'Texto' };

  repo.create = jest.fn().mockImplementation(dto => ({ ...dto }));
  repo.save = jest.fn().mockRejectedValueOnce(new Error('fail'));

  await expect(service.create(dto)).rejects.toThrow('fail');
});

  // ------------------- update -------------------
  it('update debería actualizar un notebook', async () => {
    const dto = { title: 'Actualizado' };
    const notebook = { id: 1, ...dto } as Notebook;
    jest.spyOn(repo, 'update').mockResolvedValueOnce({ affected: 1 } as any);
    jest.spyOn(repo, 'findOne').mockResolvedValueOnce(notebook);

    const result = await service.update(1, dto);
    expect(result).toEqual(notebook);
  });

  it('update debería lanzar error si repo falla', async () => {
    jest.spyOn(repo, 'update').mockRejectedValueOnce(new Error('fail'));
    await expect(service.update(1, { title: 'x' })).rejects.toThrow('fail');
  });

  // ------------------- remove -------------------
  it('remove debería eliminar un notebook', async () => {
    jest.spyOn(repo, 'delete').mockResolvedValueOnce({ affected: 1 } as any);

    const result = await service.remove(1);
    expect(result).toEqual({ affected: 1 });
  });

  it('remove debería lanzar error si repo falla', async () => {
    jest.spyOn(repo, 'delete').mockRejectedValueOnce(new Error('fail'));
    await expect(service.remove(1)).rejects.toThrow('fail');
  });
});

