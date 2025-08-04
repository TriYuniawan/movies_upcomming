export const TMDB_CONFIG = {
  baseUrl: 'https://api.themoviedb.org/3',
  apiKey: process.env.EXPO_PUBLIC_API_KEY,
  Header: {
    accept: 'application/json',
    Authorization: `Bearer ${process.env.EXPO_PUBLIC_API_KEY}`,
  },
};

export const fetchPopularMovies = async ({ query }: { query: string }) => {
  const endpoint = query
    ? `${TMDB_CONFIG.baseUrl}/search/movie?query=${encodeURIComponent(query)}`
    : `${TMDB_CONFIG.baseUrl}/discover/movie?sort_by=popularity.desc`; // ✅ tambahkan slash

  const response = await fetch(endpoint, {
    method: 'GET',
    headers: TMDB_CONFIG.Header,
  });

  if (!response.ok) {
    throw new Error(`Failed fetch Movies: ${response.statusText}`);
  }

  const text = await response.text();
  if (!text) throw new Error('Empty response');

  try {
    const data = JSON.parse(text);
    return data.results;
  } catch {
    throw new Error('Invalid JSON from server');
  }
};
