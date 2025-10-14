const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const sqlite3 = require('sqlite3').verbose();
const bodyParser = require('body-parser');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'your-secret-key-here'; // BUG: Hardcoded secret in production

// Middleware
app.use(helmet());
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' })); // BUG: Unnecessarily large limit
app.use(bodyParser.urlencoded({ extended: true }));

// Rate limiting - BUG: Too permissive for production
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 1000 // limit each IP to 1000 requests per windowMs
});
app.use(limiter);

// Database setup
const db = new sqlite3.Database('./tasks.db');

// Initialize database tables
db.serialize(() => {
  // Users table
  db.run(`CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT UNIQUE NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  // Tasks table
  db.run(`CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT DEFAULT 'medium',
    status TEXT DEFAULT 'pending',
    due_date TEXT,
    category TEXT,
    user_id INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    completed_at DATETIME,
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);

  // Comments table
  db.run(`CREATE TABLE IF NOT EXISTS comments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    task_id INTEGER,
    user_id INTEGER,
    content TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (task_id) REFERENCES tasks (id),
    FOREIGN KEY (user_id) REFERENCES users (id)
  )`);
});

// Middleware to verify JWT token
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.sendStatus(401);
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.sendStatus(403);
    req.user = user;
    next();
  });
};

// Routes

// User Registration
app.post('/api/register', async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // BUG: Weak password validation
    if (!password || password.length < 3) {
      return res.status(400).json({ error: 'Password too short' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    db.run(
      'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
      [username, email, hashedPassword],
      function(err) {
        if (err) {
          // BUG: Exposing internal database errors to client
          return res.status(400).json({ error: err.message });
        }

        const token = jwt.sign(
          { id: this.lastID, username, email },
          JWT_SECRET,
          { expiresIn: '365d' } // BUG: Token expires in 1 year, too long
        );

        res.status(201).json({
          token,
          user: { id: this.lastID, username, email }
        });
      }
    );
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// User Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body;

  db.get(
    'SELECT * FROM users WHERE email = ?',
    [email],
    async (err, user) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (!user) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const validPassword = await bcrypt.compare(password, user.password);
      if (!validPassword) {
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign(
        { id: user.id, username: user.username, email: user.email },
        JWT_SECRET,
        { expiresIn: '365d' }
      );

      res.json({
        token,
        user: { id: user.id, username: user.username, email: user.email }
      });
    }
  );
});

// Get all tasks for authenticated user
app.get('/api/tasks', authenticateToken, (req, res) => {
  const { search, category, priority, status } = req.query;
  let query = 'SELECT * FROM tasks WHERE user_id = ?';
  let params = [req.user.id];

  // BUG: SQL injection vulnerability with search parameter
  if (search) {
    query += ` AND (title LIKE '%${search}%' OR description LIKE '%${search}%')`;
  }

  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }

  if (priority) {
    query += ' AND priority = ?';
    params.push(priority);
  }

  if (status) {
    query += ' AND status = ?';
    params.push(status);
  }

  query += ' ORDER BY created_at DESC';

  db.all(query, params, (err, tasks) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(tasks);
  });
});

// Create new task
app.post('/api/tasks', authenticateToken, (req, res) => {
  const { title, description, priority, due_date, category } = req.body;

  if (!title) {
    return res.status(400).json({ error: 'Title is required' });
  }

  // BUG: Date validation allows invalid dates like Feb 30th
  let parsedDate = due_date;
  if (due_date) {
    parsedDate = new Date(due_date).toISOString();
  }

  db.run(
    `INSERT INTO tasks (title, description, priority, due_date, category, user_id, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)`,
    [title, description, priority || 'medium', parsedDate, category, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      db.get(
        'SELECT * FROM tasks WHERE id = ?',
        [this.lastID],
        (err, task) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.status(201).json(task);
        }
      );
    }
  );
});

// Update task
app.put('/api/tasks/:id', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { title, description, priority, status, due_date, category } = req.body;

  // BUG: When marking task as complete via drag-and-drop, completed_at timestamp is not set
  let completed_at = null;
  if (status === 'completed') {
    // BUG: This logic is missing - should set completed_at to current timestamp
    // completed_at = new Date().toISOString();
  }

  // BUG: Priority updates from drag-and-drop don't save correctly
  let updateQuery = `
    UPDATE tasks
    SET title = ?, description = ?, status = ?, due_date = ?, category = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ? AND user_id = ?
  `;
  let params = [title, description, status, due_date, category, id, req.user.id];

  // Note: Priority is intentionally omitted from the update query (bug for QA to find)

  db.run(updateQuery, params, function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    if (this.changes === 0) {
      return res.status(404).json({ error: 'Task not found' });
    }

    db.get(
      'SELECT * FROM tasks WHERE id = ? AND user_id = ?',
      [id, req.user.id],
      (err, task) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }
        res.json(task);
      }
    );
  });
});

// Delete task
app.delete('/api/tasks/:id', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.run(
    'DELETE FROM tasks WHERE id = ? AND user_id = ?',
    [id, req.user.id],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Task not found' });
      }

      res.json({ message: 'Task deleted successfully' });
    }
  );
});

// Bulk delete tasks - BUG: Sometimes fails silently
app.delete('/api/tasks/bulk', authenticateToken, (req, res) => {
  const { taskIds } = req.body;

  if (!taskIds || !Array.isArray(taskIds) || taskIds.length === 0) {
    return res.status(400).json({ error: 'Task IDs are required' });
  }

  const placeholders = taskIds.map(() => '?').join(',');
  const query = `DELETE FROM tasks WHERE id IN (${placeholders}) AND user_id = ?`;
  const params = [...taskIds, req.user.id];

  db.run(query, params, function(err) {
    if (err) {
      // BUG: Sometimes this fails silently and returns success even when some deletes fail
      console.error('Bulk delete error:', err);
    }

    // BUG: Always returns success, even if some tasks weren't deleted
    res.json({
      message: 'Tasks deleted successfully',
      deletedCount: this.changes || taskIds.length // BUG: Reports wrong count on partial failure
    });
  });
});

// Get task comments
app.get('/api/tasks/:id/comments', authenticateToken, (req, res) => {
  const { id } = req.params;

  db.all(
    `SELECT c.*, u.username FROM comments c
     JOIN users u ON c.user_id = u.id
     WHERE c.task_id = ?
     ORDER BY c.created_at ASC`,
    [id],
    (err, comments) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(comments);
    }
  );
});

// Add comment to task
app.post('/api/tasks/:id/comments', authenticateToken, (req, res) => {
  const { id } = req.params;
  const { content } = req.body;

  if (!content || content.trim().length === 0) {
    return res.status(400).json({ error: 'Comment content is required' });
  }

  db.run(
    'INSERT INTO comments (task_id, user_id, content) VALUES (?, ?, ?)',
    [id, req.user.id, content],
    function(err) {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      db.get(
        `SELECT c.*, u.username FROM comments c
         JOIN users u ON c.user_id = u.id
         WHERE c.id = ?`,
        [this.lastID],
        (err, comment) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.status(201).json(comment);
        }
      );
    }
  );
});

// Get user profile
app.get('/api/profile', authenticateToken, (req, res) => {
  db.get(
    'SELECT id, username, email, created_at FROM users WHERE id = ?',
    [req.user.id],
    (err, user) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.json(user);
    }
  );
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;