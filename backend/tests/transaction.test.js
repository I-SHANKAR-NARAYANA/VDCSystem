const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../src/app');
let token;
let cardId;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/testdb');
  await request(app).post('/api/auth/register').send({
    name: 'Tx User', email: 'txuser@example.com', password: 'password123'
  });
  const loginRes = await request(app).post('/api/auth/login').send({
    email: 'txuser@example.com', password: 'password123'
  });
  token = loginRes.body.token;
  const cardRes = await request(app).post('/api/cards')
    .set('Authorization', 'Bearer ' + token)
    .send({ spendingLimit: 10000 });
  cardId = cardRes.body._id;
});
afterAll(async () => {
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();
});

describe('Transaction API', () => {
  it('should create a transaction with valid card', async () => {
    const res = await request(app).post('/api/transactions')
      .set('Authorization', 'Bearer ' + token)
      .send({ cardId, amount: 500, merchant: 'Amazon' });
    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe('SUCCESS');
  });
  it('should fail transaction on blocked card', async () => {
    await request(app).patch('/api/cards/' + cardId + '/block')
      .set('Authorization', 'Bearer ' + token);
    const res = await request(app).post('/api/transactions')
      .set('Authorization', 'Bearer ' + token)
      .send({ cardId, amount: 200, merchant: 'Flipkart' });
    expect(res.statusCode).toBe(400);
    expect(res.body.transaction.status).toBe('FAILED');
    expect(res.body.transaction.reason).toBe('Card is blocked');
  });
});
