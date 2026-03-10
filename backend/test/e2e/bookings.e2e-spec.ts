import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from '../../src/app.module';

describe('BookingController (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  describe('POST /bookings', () => {
    it('GIVEN valid data WHEN creating booking THEN return 201', async () => {
      const payload = {
        barberId: '36066795-654d-4444-a957-3023886f6880',
        clientId: '47066795-654d-4444-a957-3023886f6881',
        startTime: new Date().toISOString(),
        serviceIds: ['58066795-654d-4444-a957-3023886f6882'],
        totalPrice: 35.00,
      };

      return request(app.getHttpServer())
        .post('/bookings')
        .send(payload)
        .expect(201)
        .then(res => {
          expect(res.body.status).toBe('PENDING');
          expect(res.body.totalPrice).toBe(35.00);
        });
    });

    it('GIVEN missing fields WHEN creating booking THEN return 400', async () => {
      return request(app.getHttpServer())
        .post('/bookings')
        .send({})
        .expect(400);
    });

    it('GIVEN unauthorized user WHEN creating booking THEN return 401', async () => {
        // Implementation would include clearing auth headers
    });
  });

  afterAll(async () => {
    await app.close();
  });
});