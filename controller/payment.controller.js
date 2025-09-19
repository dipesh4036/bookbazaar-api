import ApiResponse from "../utils/ApiResponse.js";
import { prisma } from "../index.js";
import APIError from "../utils/APIError.js ";
import asyncHandler from "../utils/asyncHandler.js";
import crypto from 'crypto';

export const createPayment = asyncHandler(async (req, res, next) => {
    const { orderId, amount } = req.body;

    const order = await prisma.orders.findUnique({
        where: { id: orderId }
    });

    if (!order) {
        return next(new APIError("Order not found", 404));
    }

    const payment = await prisma.payment.create({
        data: {
            orderId,
            amount,
            status: 'PENDING'
        }
    });

    return res.status(201).json(new ApiResponse(true, "Payment initiated", payment));
});

export const verifyPayment = asyncHandler(async (req, res, next) => {
    const { paymentId, signature } = req.body;

    const payment = await prisma.payment.findUnique({
        where: { id: paymentId }
    });

    if (!payment) {
        return next(new APIError("Payment not found", 404));
    }

    const expectedSignature = crypto.createHmac('sha256', process.env.PAYMENT_SECRET)
        .update(paymentId.toString())
        .digest('hex');

    if (signature !== expectedSignature) {
        return next(new APIError("Invalid payment signature", 400));
    }

    const updatedPayment = await prisma.payment.update({
        where: { id: paymentId },
        data: { status: 'COMPLETED' }
    });

    return res.status(200).json(new ApiResponse(true, "Payment verified successfully", updatedPayment));
});