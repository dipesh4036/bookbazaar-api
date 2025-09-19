import APIError from "../utils/APIError.js";
import ApiResponse from "../utils/ApiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import { prisma } from '../index.js'

export const addOrders = asyncHandler(async (req, res) => {
    const { totalAmount } = req.body;
    const userId = req.user.id

    if (!totalAmount) {
        throw new APIError()
    }

    const order = await prisma.orders.create({
        data: {
            totalAmount: totalAmount,
            userId: userId
        }
    })

    res.json(new ApiResponse(true, 201, order, "order created successfully"))
})
export const getOrders = asyncHandler(async (req, res) => {
    const allOrders = await prisma.orders.findMany()

    res.json(new ApiResponse(true, 201, allOrders, "fetch all order succssfully"))
})
export const getOrderDetails = asyncHandler(async (req, res) => {
    const orderId = req.params.id

    const order = await prisma.orders.findUnique({
        where: { id: Number(orderId) }
    })

    res.json(new ApiResponse(true, 201, order, "fetch order successfully"))
})