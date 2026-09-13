import dotenv from 'dotenv/config';

import app from './app.js';

const PORT = process.env.PORT || 8001;

const server = app.listen(PORT, () => {
  console.log(`Gateway running on port ${PORT}`);
});

server.setTimeout(30000);
