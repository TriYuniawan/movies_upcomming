import { Link } from 'expo-router';
import React from 'react';
import { Image, Text, TouchableOpacity } from 'react-native';

const MovieCard = ({
  id,
  poster_path,
  title,
  vote_average,
  release_date,
}: {
  id: number;
  poster_path: string;
  title: string;
  vote_average: number;
  release_date: string;
}) => {
  return (
    <Link href={`/movie/${id}`} asChild>
      <TouchableOpacity className="w-[30%]">
        <Image
          source={{
            uri: poster_path
              ? `https://image.tmdb.org/t/p/w500${poster_path}`
              : 'https://via.placeholder.com/600*400/1a1a1a/ffffff.png',
          }}
          className="w-full h-52 rounded-lg"
          resizeMode="cover"
        />
        <Text
          className="text-white text-sm mt-2 font-semibold"
          numberOfLines={1}
        >
          {title}
        </Text>
        <Text className="text-white text-[10px] opacity-70">
          ⭐ {vote_average} • {release_date?.slice(0, 4)}
        </Text>
      </TouchableOpacity>
    </Link>
  );
};

export default MovieCard;
