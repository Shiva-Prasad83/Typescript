const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const app = express()
const bcrypt = require('bcrypt')
const User = require('./models/user.model')
const { z } = require('zod')
app.use(express.json())
app.use(cors({
    origin: "*"
}))

app.post('/signup', async (req, res) => {
    try {
        const requiredBody = z.object({
            email: z.email().min(8).max(100),
            username: z.string().min(5),
            password:
                z.string()
                    .min(8, "Password should contain atleast 8 characters")
                    .refine((val) => /[A-Z]/.test(val), {
                        message: "Password should contain atleast 1 uppercase letter"
                    })
                    .refine((val) => /[a-z]/.test(val), {
                        message: "Password should contain atleast one lowercase letter"
                    })
                    .refine((val) => /[^A-Za-z0-9]/.test(val), {
                        message: "Password should contain atleat one special character"
                    })
        })
        const validation = requiredBody.safeParse(req.body)
        //console.log(validation.error)
        if (!validation.success) {
            return res.json({ ok: false, message: "Invalid Format", errors: validation.error })
        }
        const { username, email, password } = req.body;
        if (!username || !email || !password) {
            return res.json({ ok: false, message: "Please fill all fields" })
        }
        const existingUser = await User.findOne({ email })
        if (existingUser) {
            return res.json({ ok: false, message: "User already exists with this email" })
        }
        const passwordHash = await bcrypt.hash(password, 10)
        const user = new User({ username, email, passwordHash })
        const savedUser = await user.save()
        if (!savedUser) {
            return res.json({ ok: false, message: "Error while saving user to the database" });
        }
        return res.json({ ok: true, message: "User successfully saved to database" })
    } catch (err) {
        return res.json({ ok: false, message: 'Error while signing up', err })
    }
})

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.json({ ok: false, message: 'Please fill all fields' })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.json({ ok: false, message: "User does not exists! Try by signing up" })
        }
        const matchedPassword = await bcrypt.compare(password, user.passwordHash)
        if (!matchedPassword) {
            return res.json({ ok: false, message: "Invalid Credentials" })
        }
        return res.json({ ok: true, user })
    } catch (err) {
        return res.json({ ok: false, message: err.message })
    }
})

app.listen(3000, () => {
    console.log('Server is running on PORT 3000')
})

mongoose
    .connect("mongodb+srv://shivaprasadch83_db_user:BzY906Je1Hftw6yJ@cluster0.ctgkyva.mongodb.net/zod")
    .then(() => {
        console.log('Connected to DB')
    })
    .catch((err) => {
        console.log('Failed to Connect to DB')
    })