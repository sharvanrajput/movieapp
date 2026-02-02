import MovieCard from "@/components/MovieCard";
import SearchBar from "@/components/SearchBar";
import TrendingCard from "@/components/TrendingCard";
import { icons } from "@/constants/icons";
import { images } from "@/constants/images";
import { fetchData } from "@/services/api";
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Image,
  Text,
  View,
} from "react-native";

export default function Index() {
  const router = useRouter();

  const [data, setData] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [latest, setLatest] = useState<Movie[]>([]);
  const [trending, setTrending] = useState<Movie[]>([]);

  const fetchMovies = async () => {
    try {

      setError(null);

      const res = await fetchData({ query: "" });
      setLoading(false)
      setData(res.data.results || []);
    } catch (err: any) {
      setError(err?.message || "Failed to fetch movies");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMovies();
  }, []);

  useEffect(() => {
    setLatest(data.slice(0, 4));
    setTrending(data.slice(4));
  }, [data]);

  if (loading) {
    return (
      <View className="flex-1 bg-primary justify-center items-center">
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (error) {
    return (
      <View className="flex-1 bg-primary justify-center items-center px-5">
        <Text className="text-red-500 text-center">{error}</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-primary">
      <Image source={images.bg} className="w-full absolute z-0" />

      <FlatList
        data={trending}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <MovieCard {...item} />}
        numColumns={3}
        columnWrapperStyle={{
          gap: 15,
          paddingBottom: 10,
        }}
        contentContainerStyle={{
          paddingHorizontal: 10,
          paddingBottom: 20,
        }}
        showsVerticalScrollIndicator={false}
        ListHeaderComponent={() => (
          <>
            <Image
              source={icons.logo}
              className="w-12 h-10 mx-auto mt-20 mb-2"
            />

            <SearchBar
              onPress={() => router.push("/search")}
              placeholder="Search for a movie"
            />

            <Text className="text-lg text-white font-bold mt-5 mb-3">
              Latest Movies
            </Text>

            <FlatList
              data={latest}
              renderItem={({ item, index }) => (
                <TrendingCard movie={item} index={index} />
              )}
              keyExtractor={(item) => item.id.toString()}
              horizontal
              showsHorizontalScrollIndicator={false}
              ItemSeparatorComponent={() => <View className="w-4" />}
            />

            <Text className="text-lg text-white font-bold mt-5 mb-3">
              All Movies
            </Text>
          </>
        )}
      />
    </View>
  );
}
