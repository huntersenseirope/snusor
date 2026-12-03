// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { table, integer, text, json } from 'sdk/db';

export const sessions = table('sessions', {
  id: text('id').primaryKey(),
  data: json('data'),
  updatedAt: integer('updated_at', { mode: 'timestamp' }),
});
