const express = require('express');
const axios = require('axios');
const path = require('path');

// Variáveis da API
const API_KEY = '03ce9243ceed9d3db460c618213ca530'; // Substitua com sua chave de API
const API_URL = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}`;

// Cria o servidor Express
const server = express();
const port = 3000;

// Configura o Express para servir arquivos estáticos de forma segura,
// como index.html, estilo.css e script.js.
// O Express irá automaticamente servir o index.html quando a rota raiz for acessada.
server.use(express.static(path.join(__dirname, 'public')));

// Rota para buscar os filmes da API The Movie DB
server.get('/movies', async (req, res) => {
    try {
        const response = await axios.get(API_URL);
        const movies = response.data.results;
        res.json(movies);
    } catch (error) {
        console.error('Erro ao buscar filmes:', error);
        res.status(500).json({ error: 'Falha ao buscar filmes' });
    }
});

// Inicia o servidor e o faz escutar na porta definida
server.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
});