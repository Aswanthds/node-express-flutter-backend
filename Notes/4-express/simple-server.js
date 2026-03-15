// simple-server.js
const express = require('express');
const app = express();

app.use(express.json());

app.get('/', (req, res) => res.send('Hello from Express!'));
app.get('/app1/ping', (req, res) => res.json({ app: 'app1', ok: true }));
app.get('/app2/ping', (req, res) => res.json({ app: 'app2', ok: true }));

// Import and use the router from routes.js
const userRoutes = require('./routes');
app.use('/api', userRoutes); // All routes in routes.js will now start with /api

const port = process.env.PORT || 3000;
app.listen(port, () => console.log('Express server on port', port));