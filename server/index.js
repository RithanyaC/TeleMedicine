const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http'); // Import HTTP
const setupSocket = require('./socket/signaling'); // Import Socket Logic

dotenv.config();

const app = express();
const server = http.createServer(app); // Create HTTP Server
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
const authRoutes = require('./routes/authRoutes');
const consultationRoutes = require('./routes/consultationRoutes');
const medicineRoutes = require('./routes/medicineRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/consultations', consultationRoutes);
app.use('/api/medicines', medicineRoutes);

app.get('/', (req, res) => {
  res.send('RuralCare AI Backend is Running');
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date() });
});

// Database Connection
mongoose.connect('mongodb://localhost:27017/ruralcare', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Setup Socket.io
setupSocket(server);

// Start Server (Listen on HTTP Server, not App)
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
