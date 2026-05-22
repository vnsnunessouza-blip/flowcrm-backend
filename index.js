require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const { createServer } = require('http');
const { Server } = require('socket.io');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use((req, _res, next) => { req.io = io; next(); });

app.use('/api/contacts',       require('./routes/contacts'));
app.use('/api/messages',       require('./routes/messages'));
app.use('/api/pipeline',       require('./routes/pipeline'));
app.use('/webhooks/whatsapp',  require('./webhooks/whatsapp'));
app.use('/webhooks/instagram', require('./webhooks/instagram'));

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB conectado'))
  .catch(err => { console.error('MongoDB erro:', err); process.exit(1); });

io.on('connection', socket => {
  console.log('Cliente conectado:', socket.id);
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => console.log('FlowCRM rodando na porta ' + PORT));
