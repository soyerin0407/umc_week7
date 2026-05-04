const express = require('express');
const app = express();
const sequelize = require('./db');

const routes = require('./routes');

app.use(express.json());
app.use('/api/v1', routes);

sequelize.sync().then(() => {
  app.listen(3000, () => console.log('server running'));
});