import MovieCard from '@/components/movieCard';
import SearchBar from '@/components/searchbar';
import icons from '@/constants/icons';
import images from '@/constants/images';
import { fetchPopularMovies } from '@/services/api';
import useFetch from '@/services/useFetch';
import { Image } from 'expo-image';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Text, View } from 'react-native';

export default function Search() {
  const [searchQuery, setSearchQuery] = useState('');

  const {
    data: movies,
    loading: moviesLoading,
    fetchData: loadMovies,
    reset,
    error: moviesError,
  } = useFetch(() => fetchPopularMovies({ query: searchQuery }), false);

  useEffect(() => {
    // updateSearchCount(searchQuery, movies[0]);
    const timeoutId = setTimeout(async () => {
      if (searchQuery.trim()) {
        await loadMovies();
        if (movies && movies.length > 0 && movies[0]) {
          // Update search count for the first movie in the results
          await updateSearchCount(searchQuery, movies[0]);
        }
      } else {
        reset();
      }
    }, 1000);
    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  return (
    <View className="flex-1 bg-primary">
      <Image
        source={images.bg}
        className="flex-1 absolute w-full z-0"
        contentFit="cover"
      />

      <FlatList
        data={movies}
        renderItem={({ item }) => <MovieCard {...item} />}
        keyExtractor={(item) => item.id.toString()}
        className="px-5"
        numColumns={3}
        columnWrapperStyle={{
          justifyContent: 'center',
          gap: 16,
          marginVertical: 16,
        }}
        contentContainerStyle={{
          paddingBottom: 100,
        }}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 items-center">
              <Image source={icons.logo} className="w-12 h-10" />
            </View>

            <View className="my-5">
              <SearchBar
                placeholder="Search movies..."
                value={searchQuery}
                onChangeText={(text: string) => setSearchQuery(text)}
              />
            </View>

            {moviesLoading && (
              <ActivityIndicator
                size="large"
                color="#0000ff"
                className="my-3"
              />
            )}

            {moviesError && (
              <Text className="text-red-500 px-5 my-3">
                Error: {moviesError}
              </Text>
            )}

            {!moviesLoading &&
              !moviesError &&
              searchQuery.trim() &&
              movies?.length > 0 && (
                <Text className="text-white font-bold px-5">
                  Search results for{' '}
                  <Text className="text-accent">{searchQuery}</Text>
                </Text>
              )}
          </>
        }
        ListEmptyComponent={
          !moviesLoading && !moviesError ? (
            <View className="mt-10 px-5">
              <Text className="text-center text-gray-500">
                {searchQuery.trim() ? 'No movie found' : 'search for a movies'}
              </Text>
            </View>
          ) : null
        }
      />
    </View>
  );
}
async function updateSearchCount(searchQuery: string, movie: any) {
  try {
    // Example: Send a POST request to your backend to update search count
    await fetch('/api/search-count', {
      method: 'POST',
      body: JSON.stringify({
        query: searchQuery,
        movieId: movie.id,
      }),
      headers: {
        'Content-Type': 'application/json',
      },
    });
  } catch (error) {
    console.error('Failed to update search count:', error);
  }
}
