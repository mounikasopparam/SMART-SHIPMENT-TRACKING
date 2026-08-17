const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const locations = ["Hyderabad Hub", "Bangalore Hub", "Chennai Gateway", "Mumbai Sorting Center", "Delhi Hub", "Vijayawada Center"];
const statuses = ["In Transit", "Out for Delivery", "Arrived at Facility", "Processing at Hub"];

app.get('/api/track/:id', (req, res) => {
  const trackingId = req.params.id;

  if (!trackingId) {
    return res.status(400).json({ message: "Please enter a valid Tracking ID" });
  }

  const now = new Date();
  const currentTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const currentDate = now.toLocaleDateString();

  const num = parseInt(trackingId) || trackingId.length;
  const location = locations[num % locations.length];
  const status = statuses[num % statuses.length];

  res.json({
    id: trackingId,
    status: status,
    location: location,
    currentTime: `${currentDate} at ${currentTime}`,
    expected: "Within 24 Hours"
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend Server running on http://localhost:${PORT}`);
});