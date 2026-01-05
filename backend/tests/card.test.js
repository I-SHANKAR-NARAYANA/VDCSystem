const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
let token;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/testdb');
  await request(app).post('/api/auth/register').send({
    name: 'Card User', email: 'carduser@example.com', password: 'password123'
  });
  const res = await request(app).post('/api/auth/login').send({
    email: 'carduser@example.com', password: 'password123'
  });
  token = res.body.token;
});
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Card API', () => {
  it('should create a virtual card when authenticated', async () => {
    const res = await request(app).post('/api/cards')
      .set('Authorization', 'Bearer ' + token)
      .send({ spendingLimit: 5000 });
    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty('cardNumber');
    expect(res.body.status).toBe('ACTIVE');
  });
  it('should reject card creation without token', async () => {
    const res = await request(app).post('/api/cards').send({ spendingLimit: 5000 });
    expect(res.statusCode).toBe(401);
  });
});
