 const express = require('express');
const app = express();
app.use(express.json());

let services = [
  { id: 1, name: 'Манікюр', price: 300 },
  { id: 2, name: 'Стрижка', price: 500 }
];

app.get('/services', (req, res) => res.json(services));

app.get('/services/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const service = services.find(s => s.id === id);
  if (!service) return res.status(404).json({ message: 'Послугу не знайдено' });
  res.json(service);
});

app.post('/services', (req, res) => {
  const { name, price } = req.body;
  const id = services.length ? services[services.length - 1].id + 1 : 1;
  const newService = { id, name, price };
  services.push(newService);
  res.status(201).json(newService);
});

app.put('/services/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const service = services.find(s => s.id === id);
  if (!service) return res.status(404).json({ message: 'Послугу не знайдено' });

  const { name, price } = req.body;
  if (name) service.name = name;
  if (price) service.price = price;

  res.json(service);
});
app.delete('/services/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = services.findIndex(s => s.id === id);
  if (index === -1) return res.status(404).json({ message: 'Послугу не знайдено' });

  const deleted = services.splice(index, 1);
  res.json(deleted[0]);
});

app.listen(3000, () => console.log(`Server running at http://localhost:3000`));