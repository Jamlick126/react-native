import { Client, Avatars, Account, Databases } from 'react-native-appwrite';

export const client = new Client()
    .setProject("696633f20003fb47fec6")
    .setEndpoint("https://fra.cloud.appwrite.io/v1");

export const account = new Account(client);
export const avatars = new Avatars(client);
export const databases = new Databases(client);