import APIError from "../utils/APIError.js"
import asyncHandler from "../utils/asyncHandler.js"
import { prisma } from '../index.js'
import ApiResponse from "../utils/ApiResponse.js"

export const addBooks = asyncHandler(async (req, res) => {
    const { title, author, description, price } = req.body

    if (!title || !author || !description || !price) {
        throw new APIError(401, false, "all field are require")
    }

    const book = await prisma.books.create({
        data: {
            title: title,
            description: description,
            author: author,
            description: description,
            price: price
        }
    })

    res.json(new ApiResponse(true, 200, book, "book created successfully"))
})

export const allBooks = asyncHandler(async (req, res) => {
    const { author, price, title } = req.query;

    let query = {};

    if (author) query.author = author;
    if (title) query.title = { contains: title, mode: "insensitive" };
    if (price) query.price = { lte: Number(price) };

    const books = await prisma.books.findMany({
        where: query
    });

    res.json(new ApiResponse(true, 200, books, "All books fetched successfully"));
});


export const getBookDetails = asyncHandler(async (req, res) => {
    const { id } = req.params;  
    const book = await prisma.books.findUnique({
        where: { id: Number(id) }
    });

    if (!book) {
        throw new APIError(404, false, "Book not found");
    }

    res.json(new ApiResponse(true, 200, book, "Book details fetched successfully"));
})

export const updateBook = asyncHandler(async (req, res) => {
    const { id } = req.params;
    const { title, author, description, price } = req.body;

    const existingBook = await prisma.books.findUnique({
        where: { id: Number(id) }
    });

    if (!existingBook) {
        throw new APIError(404, false, "Book not found");
    }

    const updatedBook = await prisma.books.update({
        where: { id: Number(id) },
        data: {
            title: title || existingBook.title,
            author: author || existingBook.author,
            description: description || existingBook.description,
            price: price || existingBook.price
        }
    });

    res.json(new ApiResponse(true, 200, updatedBook, "Book updated successfully"));
})

export const deleteBook = asyncHandler(async (req, res) => {
    const { id } = req.params;

    const existingBook = await prisma.books.findUnique({
        where: { id: Number(id) }
    });

    if (!existingBook) {
        throw new APIError(404, false, "Book not found");
    }

    await prisma.books.delete({
        where: { id: Number(id) }
    });

    res.json(new ApiResponse(true, 200, null, "Book deleted successfully"));
})