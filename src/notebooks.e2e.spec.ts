import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { AppModule } from './app.module';
import { Notebook } from './notebooks/entities/notebook.entity';


describe('Notebooks E2E ', () => {
  let app: INestApplication;
  let notebookRepo: Repository<Notebook>;

beforeAll(async () => {
  const moduleFixture: TestingModule = await Test.createTestingModule({
    imports: [AppModule],
  }).compile();

app = moduleFixture.createNestApplication();
    await app.init();

notebookRepo = moduleFixture.get<Repository<Notebook>>(getRepositoryToken(Notebook));
    await notebookRepo.clear();

});

afterAll(async () => {
    await app.close();
});


it('GET-Debe devolver array vacío al iniciar', async () => {
    const res = await request(app.getHttpServer()).get('/notebooks');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(0);
});
});