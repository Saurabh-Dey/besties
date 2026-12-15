import { Request, Response } from "express"
import AuthModel from "../model/auth.model"
import bcrypt from "bcrypt"
import jwt from 'jsonwebtoken'
import mongoose from "mongoose"
import { error } from "node:console"
import { CatchError, TryError } from "../util/error"

const accessTokenExpiry = '10m'
interface PayloadInterface {
    id: mongoose.Types.ObjectId
    fullname: string
    email: string
    mobile: string
}


const generateToken = (payload: PayloadInterface) => {
    const accessToken = jwt.sign(payload, process.env.AUTH_SECRET!, { expiresIn: accessTokenExpiry })
    return accessToken
}

export const signup = async (req: Request, res: Response) => {
    try {
        await AuthModel.create(req.body)
        res.status(200).json({ message: "Signup success" })
    } catch (err: unknown) {
        if(err instanceof Error)
        res.status(500).json({ message: err.message })

    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body
        const user = await AuthModel.findOne({ email })

        if (!user)
        throw TryError("User not found, please try to signup first", 404)


        const isLogin = await bcrypt.compare(password, user.password)

        if (!isLogin)
        throw TryError("Invalid Credentials, email or password incorrect", 401)

        const payload = {
            id: user._id,
            fullname: user.fullname,
            email: user.email,
            mobile: user.mobile
        }
        const options = {
            httpOnly: true,
            maxAge: 10 * 60 * 1000,
            secure: false,
            domain: 'localhost'
        }
        const accessToken = generateToken(payload)
        res.cookie("accessToken", accessToken, options)
        res.json({ message: "Login Success" })
    } catch (err: unknown) {
        CatchError(err, res, "Login Failed!, Please try after some times")
    }
}

export const forgotPassword = (req: Request, res: Response) => {
    res.send('forgot password') 
}

export const getSession = async(req: Request, res: Response) => {
    try {
        const accessToken = req.cookies.accessToken
        if(!accessToken)
            throw TryError("Invalid Session", 401)
        const session = await jwt.verify(accessToken, process.env.AUTH_SECRET!)
        res.json(session)
    } catch (err) {
        CatchError(err, res, "Invalid Session")
    }
}