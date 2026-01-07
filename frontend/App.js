// app.js
import React, { useMemo, useState } from 'https://esm.sh/react@18';

const seedTasks = [
  { id: 1, title: 'Set up the project structure', status: 'pending' },
  { id: 2, title: 'Sketch the UI interactions', status: 'completed' },
  { id: 3, title: 'Write API design notes', status: 'pending' },
];

const e = React.createElement;

function App() {
  const [tasks, setTasks] = useState(seedTasks);
  const [title, setTitle] = useState('');

  const stats = useMemo(() => {
    const completed = tasks.filter((t) => t.status === 'completed').length;
    return { total: tasks.length, completed, pending: tasks.length - completed };
  }, [tasks]);

  const handleAdd = (event) => {
    event.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    setTasks((prev) => [
      ...prev,
      { id: Date.now(), title: trimmed, status: 'pending' },
    ]);
    setTitle('');
  };

  const toggleStatus = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? {
              ...task,
              status: task.status === 'completed' ? 'pending' : 'completed',
            }
          : task
      )
    );
  };

  return e(
    'div',
    { className: 'page' },
    e(
      'header',
      { className: 'header' },
      e(
        'div',
        null,
        e('p', { className: 'eyebrow' }, 'Task Tracker'),
        e('h1', null, 'Stay on top of your work'),
        e(
          'p',
          { className: 'subhead' },
          'Minimal, readable UI with client-side state. Add tasks, toggle completion, and keep the list tidy.'
        )
      ),
      e(
        'div',
        { className: 'stats' },
        e(
          'div',
          { className: 'stat' },
          e('span', { className: 'label' }, 'Total'),
          e('span', { className: 'value' }, stats.total)
        ),
        e(
          'div',
          { className: 'stat' },
          e('span', { className: 'label' }, 'Pending'),
          e('span', { className: 'value' }, stats.pending)
        ),
        e(
          'div',
          { className: 'stat' },
          e('span', { className: 'label' }, 'Completed'),
          e('span', { className: 'value' }, stats.completed)
        )
      )
    ),
    e(
      'main',
      { className: 'card' },
      e(
        'form',
        { className: 'add-form', onSubmit: handleAdd },
        e('input', {
          type: 'text',
          placeholder: 'Add a new task...',
          value: title,
          onChange: (evt) => setTitle(evt.target.value),
          'aria-label': 'Task title',
        }),
        e(
          'button',
          { type: 'submit', disabled: !title.trim() },
          'Add task'
        )
      ),
      e(
        'ul',
        { className: 'task-list' },
        ...tasks.map((task) =>
          e(
            'li',
            { key: task.id, className: `task ${task.status}` },
            e(
              'label',
              null,
              e('input', {
                type: 'checkbox',
                checked: task.status === 'completed',
                onChange: () => toggleStatus(task.id),
              }),
              e('span', { className: 'title' }, task.title)
            ),
            e(
              'span',
              { className: `pill ${task.status}` },
              task.status === 'completed' ? 'Completed' : 'Pending'
            )
          )
        ),
        tasks.length === 0 &&
          e(
            'li',
            { className: 'empty' },
            'No tasks yet. Add your first one!'
          )
      )
    )
  );
}

export default App;

