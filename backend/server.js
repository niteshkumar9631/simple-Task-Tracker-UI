import express from 'express';
import cors from 'cors';

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const store = {
  tasks: [
    {
      id: 1,
      title: 'Set up API routes',
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: 2,
      title: 'Draft frontend UI',
      status: 'completed',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ],
  nextId: 3,
};

const validStatuses = new Set(['pending', 'completed']);

app.get('/tasks', (req, res) => {
  res.json(store.tasks);
});

app.post('/tasks', (req, res) => {
  const { title } = req.body ?? {};
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({ error: 'Title is required' });
  }

  const now = new Date().toISOString();
  const task = {
    id: store.nextId++,
    title: title.trim(),
    status: 'pending',
    createdAt: now,
    updatedAt: now,
  };
  store.tasks.push(task);
  return res.status(201).json(task);
});

app.patch('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const { status } = req.body ?? {};

  if (!validStatuses.has(status)) {
    return res
      .status(400)
      .json({ error: 'Status must be "pending" or "completed"' });
  }

  const task = store.tasks.find((t) => t.id === Number(id));
  if (!task) {
    return res.status(404).json({ error: 'Task not found' });
  }

  task.status = status;
  task.updatedAt = new Date().toISOString();
  return res.json(task);
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ error: 'Unexpected error' });
});

app.listen(port, () => {
  console.log(`Task API running on http://localhost:${port}`);
});

