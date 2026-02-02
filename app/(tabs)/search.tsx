import MovieCard from '@/components/MovieCard';
import SearchBar from "@/components/SearchBar";
import { icons } from '@/constants/icons';
import { images } from '@/constants/images';
import { fetchData } from '@/services/api';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Image, StyleSheet, Text, View } from 'react-native';

const search = () => {


  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("")

  const fetchMovies = async () => {
    try {
      setLoading(true);
      setError(null);

      const res = await fetchData({ query: search });

      setData(res.data.results);
    } catch (err: any) {
      setError(err?.message || "Failed to fetch movies");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const tid = setTimeout(() => {
      if (search.trim()) {
        fetchMovies();
      } else {
        setData([])
      }
    }, 500);

    return () => clearInterval(tid)
  }, [search]);


  return (
    <View className='flex-1 bg-primary'>
      <Image source={images.bg} className={"absolute w-full"} />

      <FlatList
        data={data}
        renderItem={({ item }) => (
          <MovieCard {...item} />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        columnWrapperStyle={{
          gap: 15,
          paddingBottom: 10,
        }}
        className="px-2"
        contentContainerStyle={{
          marginBottom: 100

        }}
        ListHeaderComponent={
          <>
            <View className="w-full flex-row justify-center mt-20 mb-5 items-center">
              <Image source={icons.logo} className='size-12' />
            </View>
            <View className="my-5 ">
              <SearchBar
                onPress={() => (null)}
                placeholder='Search movies'
                value={search}
                onChangeText={(text: string) => setSearch(text)}
              />
            </View>

            {loading && (
              <ActivityIndicator size="large" color={"#0000ff"} className="mt-10 self-center" />
            )}

            {error && !loading && (
              <Text className="text-red-500 text-center mt-5">
                {error}
              </Text>
            )}
            {!error && !loading && search.trim() && data?.length > 0 && (
              <Text className="text-lg text-white font-bold mb-5">
                Search result for <Text className='text-accent'>{search}</Text>
              </Text>
            )}

          </>
        }

        ListEmptyComponent={
          !loading && !error ? (
            <View className='mt-10 px-5'>
              <Text className='text-center text-gray-500 '>{search.trim() ? "No Movie Found" : null}</Text>
            </View>
          ) : null
        }
      />

    </View>
  )
}

export default search

const styles = StyleSheet.create({})