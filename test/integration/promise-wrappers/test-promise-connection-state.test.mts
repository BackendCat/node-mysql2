import { describe, it, strict } from 'poku';
import { createConnection, createPool } from '../../common.test.mjs';

await describe('state of a promise connection', async () => {
  const connection = createConnection().promise();

  await it('should be authenticated once connected', async () => {
    await connection.connect();
    strict.equal(connection.state, 'authenticated');
  });

  await connection.end();

  it('should be disconnected after end()', () => {
    strict.equal(connection.state, 'disconnected');
  });
});

await describe('state of a promise pool connection', async () => {
  const pool = createPool().promise();
  const connection = await pool.getConnection();

  it('should be authenticated while acquired', () => {
    strict.equal(connection.state, 'authenticated');
  });

  connection.release();
  await pool.end();
});
