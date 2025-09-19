import asyncHandler from '../utils/asyncHandler.js';
import { prisma } from '../index.js'
import { registerSchema, loginSchema, forgotPasswordSchema } from '../validation/auth.validation.js'
import crypto from 'crypto'
import { result } from '../utils/email.js'
import bcrypt from 'bcryptjs'
import { verificationEmail, forgotPasswordEmail, resetPasswordEmail } from '../utils/emailTemplates.js'
import jwt from 'jsonwebtoken'
import APIError from '../utils/APIError.js';
import ApiResponse from '../utils/ApiResponse.js';


const generateAccessAndRefreshToken = (user) => {
    const accessToken = jwt.sign({ id: user.id }, process.env.ACCESS_TOKEN_SECRET, { expiresIn: '7min' })
    const refreshToken = jwt.sign({ id: user.id }, process.env.REFRESH_TOKEN_SECRET, { expiresIn: '1d' })
    return { accessToken, refreshToken }
}

export const registerAuth = asyncHandler(async (req, res) => {
    const { username, email, password ,role } = req.body;

    // validation 
    const parsed = registerSchema.safeParse({ email, username, password });
    if (!parsed.success) throw new APIError(400, parsed.error.message, false)

    // check user already exist
    const userExist = await prisma.user.findUnique({
        where: {
            email: email
        }
    })

    if (userExist) {
        throw new APIError(400, "User already exists", false)
    }


    // generate verification token & expiry
    const token = await crypto.randomBytes(32).toString("hex")
    console.log(token)
    const expiry = new Date(Date.now() + 360000) // 6 min

    // const emailHtml = verificationEmail(username, token)
    // const { data, error } = await result(email, "Verify your email", emailHtml)
    // if (error) throw new APIError(400, error.message, false)

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
        data: {
            username,
            email,
            password: hashedPassword,
            verificationToken: token,
            verificationTokenExpiry: expiry,
            role : role || 'USER'
        },
        select: {
            id: true,
            username: true,
            email: true,
            role: true,
            createdAt: true,
            updatedAt: true
        }
    })


    res.status(201).json(new ApiResponse(true, 201, user, "User created successfully"))
})

export const verify = asyncHandler(async (req, res) => {
    const token = req.params.token;

    if (!token) throw new APIError(400, "Token is required", false);

    // Find the user by token
    const user = await prisma.user.findFirst({
        where: { verificationToken: token },
    });

    if (!user) throw new APIError(400, "User not found", false);

    const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            isActive: true,
            verificationToken: null,
            verificationTokenExpiry: null,
        },
    });

    const userData = await prisma.user.findUnique({
        where: { id: updatedUser.id },
        select: {
            id: true,
            username: true,
            email: true,
            createdAt: true,
            updatedAt: true,
        },
    });

    res.json(new ApiResponse(true, 200, userData, "User verified successfully"));

})

export const loginAuth = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // validation
    const parsed = loginSchema.safeParse({ email, password });
    if (!parsed.success) throw new APIError(400, parsed.error.message, false)

    // check user already exist
    const user = await prisma.user.findUnique({
        where: { email: email }
    })

    if (!user) throw new APIError(400, "User not found", false)

    // check password
    const isPasswordCorrect = await bcrypt.compare(password, user.password)
    if (!isPasswordCorrect) throw new APIError(400, "Invalid password", false)

    const { accessToken, refreshToken } = generateAccessAndRefreshToken(user)

    const updaatedUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            refreshToken: refreshToken
        }
    })
    const Option = {
        httpOnly: true,
        secure: true,
    }

    res.cookie('refreshToken', refreshToken, Option)
    res.cookie('accessToken', accessToken, Option)

    res.json(new ApiResponse(true, 200, user, "Login successful"))

})

export const logout = asyncHandler(async (req, res) => {
    const user = req.user

    const dbUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            refreshToken: null
        }
    })

    const Option = {
        httpOnly: true,
        secure: true,
    }

    res.cookie("accessToken", "", Option)
    res.cookie("refreshToken", "", Option)

    res.json(new ApiResponse(true, 200, "", "user Logout Successfully"))
})


export const refreshToken = asyncHandler(async (req, res) => {
    const { refreshToken } = req.cookies || req.body.refreshToken

    // validtion
    if (!refreshToken) {
        throw new APIError(401, false, "user Unauthorized!")
    }

    // decode & find user
    const decodedUser = jwt.verify(refreshToken, process.env.REFRESH_TOKEN_SECRET)

    const user = await prisma.user.findUnique({
        where: { id: decodedUser.id }
    })

    if (!user) {
        throw new APIError(400, false, "user is not register")
    }

    if (refreshToken !== user.refreshToken) {
        throw new APIError(401, "refresh token is used")
    }

    const { accessToken, refreshToken: newRefreshToken } = await generateAccessAndRefreshToken(user)
    // check user DB refresh token and provided refresh token
    const updateuser = await prisma.user.update({
        where: { id: user.id },
        data: {
            refreshToken: newRefreshToken
        }
    })

    const Options = {
        httpOnly: true,
        secure: true
    }
    return res
        .cookie("accessToken", accessToken, Options)
        .cookie("refreshToken", newRefreshToken, Options)
        .json(new ApiResponse(200, { accessToken, refreshToken: newRefreshToken }, "refresh token successfully ✅"))

})

export const forgotPassword = asyncHandler(async (req, res) => {
    const { email } = req.body

    // validation
    const parsed = forgotPasswordSchema.safeParse({ email })
    if (!parsed.success) throw new APIError(400, parsed.error.message, false)

    //Find user by email
    const user = await prisma.user.findUnique({
        where: { email: email }
    })

    // Generate password reset token & expiry (crypto.randomBytes(32).toString("hex"))
    const token = crypto.randomBytes(32).toString("hex")
    const expiry = new Date(Date.now() + 360000)

    const emailHtml = forgotPasswordEmail(email, token)
    const { data, error } = await result(email, "Verify your email", emailHtml)
    if (error) throw new APIError(400, error.message, false)

    const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            forgotPasswordToken: token,
            forgotPassowrdTokenExpiry: expiry
        }
    })

    res.json(new ApiResponse(true, 200, "", "user token created Successfully"))

})

export const resetPassword = asyncHandler(async (req, res) => {
    const token = req.params.token
    const { newpassword } = req.body

    if (!token || !newpassword) {
        throw new APIError(401, false, "password or token not found")
    }

    const newHasedPassword = await bcrypt.hash(newpassword, 10)

    // Find user by reset token and check expiry
    const user = await prisma.user.findFirst({
        where: { forgotPasswordToken: token }
    })

    // Update user password and clear reset token
    const updatedUser = await prisma.user.update({
        where: { id: user.id },
        data: {
            password: newHasedPassword,
            forgotPasswordToken: null,
            forgotPassowrdTokenExpiry: null
        },
        select: {
            id: true,
            username: true,
            email: true,
            password: true
        }

    })

    //Send success response
    res.json(new ApiResponse(true, 200, updatedUser, "user password reset successfully"))

})

export const changePassword = asyncHandler(async (req, res) => {
    const { oldPassword, newPassword } = req.body
    const userId = req.user.id // user id from auth middleware (JWT/session)

    if (!oldPassword || !newPassword) {
        throw new APIError(400, "Both old and new password are required", false)
    }

    // 1️⃣ Get user from DB
    const user = await prisma.user.findUnique({ where: { id: userId } })
    if (!user) throw new APIError(404, "User not found", false)

    // 2️⃣ Compare old password
    const isMatch = await bcrypt.compare(oldPassword, user.password)
    if (!isMatch) throw new APIError(401, "Old password is incorrect", false)

    const hashPassword = bcrypt.hash(newPassword, 10)

    // 3️⃣ Hash and update new password
    await prisma.user.update({
        where: { id: userId },
        data: { password: await hashPassword }
    })

    res.status(200).json(new ApiResponse(true, 200, null, "Password changed successfully"))
})

export const profile = asyncHandler(async (req, res) => {
    const user = req.user

    res.json(new ApiResponse(true, 200, user, "user fecth successful"))
})
