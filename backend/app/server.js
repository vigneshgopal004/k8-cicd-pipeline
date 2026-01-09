const express = require('express');
const app = express();

app.get('/health', (req, res) => {
  res.send('OK');
});

app.get('/orders', (req, res) => {
  res.json({
    service: "order-service",
    status: "running"
  });
});

app.listen(8080, '0.0.0.0', () => {
  console.log("Order service running on port 8080");
});
