const express = require('express');
const app = express();
const port = 3000;

app.get('/', (request, response) => {
    response.send('Bem-vindo ao meu servidor Node.js!');
});


app.get('/produtos', (request, response) => {
    response.send('Esta é a lista de produtos! Rota criada com sucesso.');
});

app.listen(port, () => {
    console.log(`Servidor a rodar em http://localhost:${port}`);
});
