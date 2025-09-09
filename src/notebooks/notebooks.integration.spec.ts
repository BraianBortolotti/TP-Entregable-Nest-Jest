import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { TypeOrmModule } from '@nestjs/typeorm';
import { NotebooksModule } from './notebooks.module';
import { Notebook } from './entities/notebook.entity';

describe('Notebooks Integration (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [
        NotebooksModule,
       TypeOrmModule.forRoot({
        type: 'mysql',
        host: 'localhost',
        port: 3306,
        username: 'root',
        password: 'admin1234',
        database: 'notebooks',
        entities: [Notebook],
        synchronize: true,
}),
      ],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  it('/GET notebooks', async () => {
    const response = await request(app.getHttpServer()).get('/notebooks');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  it('/POST notebooks', async () => {
    const response = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Nota Test', content: 'Contenido Test' });

    expect(response.status).toBe(201);
    expect(response.body.title).toBe('Nota Test');
    expect(response.body.content).toBe('Contenido Test');
  });

  it('/GET notebooks/:id', async () => {
    const post = await request(app.getHttpServer())
      .post('/notebooks')
      .send({ title: 'Nota 2', content: 'Contenido 2' });

    const response = await request(app.getHttpServer()).get(`/notebooks/${post.body.id}`);
    expect(response.status).toBe(200);
    expect(response.body.title).toBe('Nota 2');
  });
});