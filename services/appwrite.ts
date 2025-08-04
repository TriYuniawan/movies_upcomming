import { Client } from 'react-native-appwrite';
const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client().setEndpoint('https://nyc.cloud.appwrite.io/v1');

export const updateSearchCount = async (query: string, movie: Movie) => {};
