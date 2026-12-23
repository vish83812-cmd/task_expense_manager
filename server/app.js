const express = require('express');
const cors = require('cors');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// Allow browser requests only from CLIENT_URL
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow non-browser requests with no Origin header (curl, Postman, Supertest)
      if (!origin) return callback(null, true);
      const allowedOrigin = process.env.CLIENT_URL;
      if (allowedOrigin && origin === allowedOrigin) {
        return callback(null, true);
      }
      const err = new Error('Not allowed by CORS');
      err.statusCode = 403;
      return callback(err);
    },
  })
);

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use(notFound);
app.use(errorHandler);

module.exports = app;
