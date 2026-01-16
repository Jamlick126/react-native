import { createContext, useState } from "react";
import { useUser } from "../hooks/useUser";
import { databases } from "../lib/appwrite";
import { ID, Permission, Role } from "react-native-appwrite";

const DATABASE_ID = "696a321e0003ce64c41b"
const COLLECTION_ID = "dLEhiYtS2FNqb0xkvp8R1Wgv"

const BooksContext = createContext();

export function BooksProvider({ children }) {
    const [books, setBooks] = useState([]);
    const { user } = useUser()

    async function fetchBooks() {
        try {

        } catch (error) {
            console.error("Error fetching books:", error);
        }
    }

    async function fetchBookById(id) {
        try {

        } catch (error) {
            console.error(`Error fetching book with ID ${id}:`, error);
        }
        
    }

    async function createBook(data) {
        if (!user || !user.$id) {
            alert("You must be logged in to create a book!");
            console.error("No authenticated user found. Cannot create book.");
            return;
    }
    console.log("SENDING TO APPWRITE:", { ...data, userId: user?.$id });
        try {
            const newBook = await databases.createDocument(
                DATABASE_ID, 
                COLLECTION_ID, 
                ID.unique(), 
                {
                title: data.title,
                author: data.author,
                description: data.description,
                userId: user.$id
            },
            [
                Permission.write(Role.user(user.$id)),
                Permission.read(Role.user(user.$id)),
                Permission.update(Role.user(user.$id)),
                Permission.delete(Role.user(user.$id)),
            ]);
             // Update the local state so the UI refreshes
             alert("Success! Document ID: " + newBook.$id);
        setBooks((prev) => [newBook, ...prev]);
        return newBook; 

        } catch (error) {
            console.error("Error creating book:", error.message);
            throw error;
        }
    }

    async function deleteBook(id) {
        try {

        } catch (error) {
            console.error(`Error deleting book with ID ${id}:`, error);
        }
    }

    return (
        <BooksContext.Provider value={{ books, fetchBookById, fetchBooks, createBook, deleteBook, setBooks }}>
            {children}
        </BooksContext.Provider>
    );
}   

export {BooksContext} ;
