import asyncHandler from "../utils/asyncHandler.js"
import APIError from "../utils/APIError.js"
import ApiResponse from "../utils/ApiResponse.js"
import { prisma } from '../index.js'

export const addReview = asyncHandler(async (req, res) => {
    const { content, rating } = req.body
    const bookId = req.params.bookId
    const userId = req.user.id

    if (!content || !rating) {
        throw new APIError(400, "all fields are requied!")
    }

    const review = await prisma.review.create({
        data: {
            content: content,
            rating: rating,
            userId: userId,
            bookId: Number(bookId)
        }
    })

    res.json(new ApiResponse(true, 201, review, "review added successfully"))
})
export const getReview = asyncHandler(async (req, res) => {
    const bookId = req.params.bookId

    const review = await prisma.review.findUnique({
        where: { id: Number(bookId) }
    })

    res.json(new ApiResponse(true, 201, review, 'fetch  book review successfully'))
})
export const deleteReview = asyncHandler(async (req, res) => {
    const reviewId = req.params.id

    const deleteReview = await prisma.review.delete({
        where : {id : Number(reviewId)}
    })

    res.json(new ApiResponse(true,201,deleteReview,"Delete review successfully"))
})