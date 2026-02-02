import { Header } from "@react-navigation/elements"
import axios from "axios"




export const api = axios.create({
  baseURL: "https://api.themoviedb.org/3/"
})


export const fetchData = async ({ query }: { query: string | null }) => {
  return api.get(
    query
      ? `/search/movie?query=${encodeURIComponent(query)}&include_adult=false`
      : "/discover/movie"
  );
};


api.interceptors.request.use((config) => {
  const token = process.env.EXPO_PUBLIC_MOVIE_API_KEY;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});


// discover/movie

// keyword/keyword_id/movies?include_adult=false&language=en-US&page=1';
// /discover/movie
