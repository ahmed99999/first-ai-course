import { Hono } from 'hono';
import { chatController } from './controllers/chat.controller';

const app = new Hono();

app.get('/', (context) => {
  return context.text('Hello Hono!');
});

app.get('/api/courses', (context) => {
  return context.json([
    { id: 1, title: 'Course 1' },
    { id: 2, title: 'Course 2' },
    { id: 3, title: 'Course 3' },
  ]);
});

app.route('/api/chat', chatController.routes);

export default app;
