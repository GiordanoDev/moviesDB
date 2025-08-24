const movieList = document.getElementById('movie-list');

async function fetchMovies() {
    try {
        // Faz a requisição para a rota do nosso próprio servidor Node.js
        const response = await fetch('/movies');
        
        // Verifica se a resposta da requisição foi bem-sucedida
        if (!response.ok) {
            throw new Error('Falha na requisição: ' + response.statusText);
        }
        
        // Converte a resposta em JSON
        const movies = await response.json();
        
        // Itera sobre a lista de filmes e exibe cada um na página
        movies.forEach(movie => {
            const movieItem = document.createElement('div');
            movieItem.classList.add('movie-item');
            
            // Constrói a URL completa da imagem do pôster
            const imageUrl = `https://image.tmdb.org/t/p/w500/${movie.poster_path}`;

            movieItem.innerHTML = `
                <img src="${imageUrl}" alt="${movie.title}">
                <h2>${movie.title}</h2>
                <p>Lançamento: ${movie.release_date}</p>
            `;
            movieList.appendChild(movieItem);
        });

    } catch (error) {
        console.error('Erro ao carregar filmes:', error);
        movieList.innerHTML = '<p>Não foi possível carregar os filmes. Tente novamente mais tarde.</p>';
    }
}

// Chama a função para buscar e exibir os filmes
fetchMovies();