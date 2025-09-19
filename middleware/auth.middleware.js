import { prisma } from '../index.js'
import asyncHandler from "../utils/asyncHandler.js";
import jwt from 'jsonwebtoken'

export const user = asyncHandler(async (req, res, next) => {
    const {accessToken} = req.cookies

    const decodedUser = jwt.verify(accessToken, process.env.ACCESS_TOKEN_SECRET);

    const user = await prisma.user.findUnique({
        where: { id: decodedUser.id }
    })

    req.user = user
    next()
})