import "dotenv/config";
import cookieParser from "cookie-parser";
import express from "express";
import { PrismaClient } from '@prisma/client';


export const prisma = new PrismaClient();

const app = express();
const PORT = process.env.PORT || 4000;

// * Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

app.get("/", (req, res) => {
    return res.send("Hi Everyone.");
});

// * routes file
import authRoute from "./routes/auth.routes.js"
import bookRoute from './routes/book.routes.js'
import orderRoute from './routes/order.routes.js'
import reviewRoute from './routes/review.routes.js'
import paymentRoute from './routes/payment.routes.js'

app.use("/api", authRoute);
app.use('/api', bookRoute)
app.use('/api', orderRoute)
app.use('/api', reviewRoute)
app.use('/api', paymentRoute)

app.listen(PORT, () => console.log(`Server is running on PORT ${PORT}`));
