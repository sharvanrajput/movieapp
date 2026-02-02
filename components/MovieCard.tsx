import { View, Text, TouchableOpacity, Image } from 'react-native'
import React from 'react'
import { Link } from 'expo-router'
import { icons } from '@/constants/icons'

const MovieCard = ({ id, title, poster_path, release_date, vote_average }: Movie) => {
  return (
    <Link href={`/movies/${id}`} asChild>
      <TouchableOpacity className='w-[30%] mx-auto'>
        <Image

          source={{
            uri: poster_path ?
              `https://image.tmdb.org/t/p/w500${poster_path}` :
              `https://placehold.co/600x400/1a1a1a/ffffff.png`
          }}

          className='w-full h-52 rounded-lg'
          resizeMode='cover'
        />

        <Text numberOfLines={1} className='text-white text-sm mt-2 font-bold'>{title}</Text>

        <View className='flex-row items-center justify-start'>
          <Image source={icons.star} className='size-4' />
          <Text className='text-light-100 ms-1 text-sm'>{Math.round(vote_average / 2)}</Text>
        </View>

        <View className='flex-row items-center justify-between'>
          <Text className='text-xs text-light-300'>
            {release_date?.split("-")[0]}
          </Text>
          {/* <Text className='text-xs font-medium text-light-300 uppercase'>
            Movie
          </Text> */}
        </View>

      </TouchableOpacity>
    </Link>
  )
}

export default MovieCard