const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

const clientBuildPath = path.join(__dirname, '../client/dist');

console.log('=== Server Debug Info ===');
console.log('__dirname:', __dirname);
console.log('clientBuildPath:', clientBuildPath);
console.log('clientBuildPath exists:', fs.existsSync(clientBuildPath));

if (fs.existsSync(clientBuildPath)) {
  console.log('Files in dist:', fs.readdirSync(clientBuildPath));
}

app.use('/api/v1', require('./src/routes/v1'));

app.get('/api', (req, res) => {
  res.json({
    message: 'API сервер для модерации объявлений',
    version: '1.0.0'
  });
});

if (fs.existsSync(clientBuildPath)) {
  app.use(express.static(clientBuildPath));
  
  app.get('*', (req, res) => {
    res.sendFile(path.join(clientBuildPath, 'index.html'));
  });
} else {
  app.get('*', (req, res) => {
    res.status(404).json({
      error: 'Клиент не найден',
      message: 'Папка client/dist не существует',
      searchedPath: clientBuildPath
    });
  });
}

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    error: 'Что-то пошло не так!',
    message: err.message
  });
});

app.listen(PORT, () => {
  console.log(`Сервер запущен на порту ${PORT}`);
});

module.exports = app;