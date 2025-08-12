const API_KEY ="9e6d822098eabe5e5fe2e5b8b6c032ef";
const BASE_URL = "https://api.themoviedb.org/3";

export const getPopularMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
    const data = await response.json();
    return data.results;
};
export const searchMovies = async (query) => {
    const response = await fetch(`${BASE_URL}/search/movie?api_key=${API_KEY}&language=en-US&query=${query}&page=1&include_adult=false`);
    const data = await response.json();
    return data.results;
}