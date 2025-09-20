import { Test, TestingModule } from '@nestjs/testing';
import { Sha256Controller } from './sha256.controller';

describe('Sha256Controller', () => {
  let controller: Sha256Controller;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [Sha256Controller],
    }).compile();

    controller = module.get<Sha256Controller>(Sha256Controller);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
