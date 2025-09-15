

import request from 'supertest';
import server, { connectDB} from '../server.js';
import db from '../config/db.js'

// describe('GET /api', () => {
//     it('should send back a json response', async () => {
//         const res = await request(server).get('/api');

//         expect(res.status).toBe(200);
//         expect(res.headers['content-type']).toMatch(/json/);
//         expect(res.body.msg).toBe('Desde api');

//         expect(res.status).not.toBe(404);
//         expect(res.body.msg).not.toBe('desde api');
//     })
// })

// jest.mock('../config/db.js', () => ({
//   __esModule: true,
//   default: {
//     authenticate: jest.fn(),
//     sync: jest.fn(), // ✅ agrega esto
//   },
// }));

// describe('connectDB', () => {
//   it('should handle database connection error', async () => {
//     const error = new Error('Hubo un error al conectar a la BD');

//     const authenticateMock = db.authenticate as jest.Mock;
//     const syncMock = db.sync as jest.Mock;

//     authenticateMock.mockRejectedValueOnce(error);

//     const consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});

//     await connectDB();

//     expect(consoleSpy).toHaveBeenCalledWith('Hubo un error al conectar a la BD', error);

//     consoleSpy.mockRestore();
//   });
// });

// describe('connectDB', () => {
//     it('should hanlde database connection error', async () => {
//         jest.spyOn(db, 'authenticate').mockRejectedValueOnce(new Error('Hubo un error al conectar a la BD'));
//         const consoleSpy = jest.spyOn(console, 'log')

//         await connectDB();

//         expect(consoleSpy).toHaveBeenCalledWith(expect.stringContaining('Hubo un error al conectar a la BD'), expect.any(Error));
//     })
// })