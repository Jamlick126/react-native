import { createContext, useEffect, useState } from "react";
import { useUser } from "../hooks/useUser";
import { databases, client } from "../lib/appwrite";
import { ID, Permission, Query, Role } from "react-native-appwrite";

const DATABASE_ID = "696a321e0003ce64c41b"
const COLLECTION_ID = "dLEhiYtS2FNqb0xkvp8R1Wgv"

const BooksContext = createContext();

export function BooksProvider({ children }) {
    const [books, setBooks] = useState([]);
    const { user } = useUser()

    async function fetchBooks() {
        try {
            const response = await databases.listDocuments(
                DATABASE_ID,
                COLLECTION_ID,
                [
                    Query.equal('userId', user.$id),
                ]
            )

            setBooks(response.documents);
            console.log(response.documents)

        } catch (error) {
            console.error("Error fetching books:", error);
        }
    }

    async function fetchBookById(id) {
        try {
            const response = await databases.getDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )
            
            return response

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
        try {
            const newBook = await databases.createDocument(
                DATABASE_ID, 
                COLLECTION_ID, 
                ID.unique(), 
                {
                ...data,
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
            await databases.deleteDocument(
                DATABASE_ID,
                COLLECTION_ID,
                id
            )

        } catch (error) {
            console.error(`Error deleting book with ID ${id}:`, error);
        }
    }

    useEffect(() => {
        let unsubscribe
        const channel = `databases.${DATABASE_ID}.collections.${COLLECTION_ID}.documents`

        if ( user) {
            fetchBooks()
            unsubscribe = client.subscribe(channel,(response) => {
                const { payload, events } = response

                if (events[0].includes('create')) {
                    setBooks((prevBooks) => [...prevBooks, payload])
                }

                  if (events[0].includes('delete')) {
                    setBooks((prevBooks) => prevBooks.filter((book) => book.$id !== payload.$id))
                }

            })
        } else {
            setBooks([]);
        }

        return () => {
            if (unsubscribe) unsubscribe()
        }


    }, [user])

    return (
        <BooksContext.Provider value={{ books, fetchBookById, fetchBooks, createBook, deleteBook, setBooks }}>
            {children}
        </BooksContext.Provider>
    );
}   

export {BooksContext} ;
