const request = require('supertest');
const app = require('../src/app');
const model = require('../src/models/studentModel');

jest.mock('../src/models/studentModel');

describe('Student API Tests', () => {

  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('GET /api/students - should return all students', async () => {
    model.getAll.mockResolvedValue({
      rows: [{ id: 1, name: 'John' }]
    });

    const res = await request(app).get('/api/students');

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(1);
  });

  test('GET /api/students - empty list', async () => {
    model.getAll.mockResolvedValue({ rows: [] });

    const res = await request(app).get('/api/students');

    expect(res.body).toEqual([]);
  });

  test('GET /api/students/:id - found', async () => {
    model.getById.mockResolvedValue({
      rows: [{ id: 1, name: 'John' }]
    });

    const res = await request(app).get('/api/students/1');

    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });

  test('GET /api/students/:id - not found', async () => {
    model.getById.mockResolvedValue({ rows: [] });

    const res = await request(app).get('/api/students/999');

    expect(res.body).toEqual({});
  });

  test('POST /api/students - create student', async () => {
    model.create.mockResolvedValue({
      rows: [{ id: 1, name: 'Test' }]
    });

    const res = await request(app)
      .post('/api/students')
      .send({
        name: 'Test',
        email: 'test@mail.com',
        course: 'Math'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Test');
  });

  test('POST /api/students - missing fields', async () => {
    model.create.mockResolvedValue({
      rows: [{}]
    });

    const res = await request(app)
      .post('/api/students')
      .send({});

    expect(res.statusCode).toBe(200);
  });

  test('PUT /api/students/:id - update student', async () => {
    model.update.mockResolvedValue({
      rows: [{ id: 1, name: 'Updated' }]
    });

    const res = await request(app)
      .put('/api/students/1')
      .send({
        name: 'Updated',
        email: 'new@mail.com',
        course: 'Physics'
      });

    expect(res.statusCode).toBe(200);
    expect(res.body.name).toBe('Updated');
  });

  test('PUT /api/students/:id - not found', async () => {
    model.update.mockResolvedValue({ rows: [] });

    const res = await request(app)
      .put('/api/students/999')
      .send({});

    expect(res.body).toEqual({});
  });

  test('DELETE /api/students/:id - delete student', async () => {
    model.delete.mockResolvedValue({ rows: [] });

    const res = await request(app).delete('/api/students/1');

    expect(res.statusCode).toBe(200);
    expect(res.body.message).toBe('Deleted');
  });

  test('DELETE /api/students/:id - db error', async () => {
    model.delete.mockRejectedValue(new Error('DB error'));

    const res = await request(app).delete('/api/students/1');

    expect(res.statusCode).toBe(500);
  });

});