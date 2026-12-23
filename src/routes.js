import express from 'express'
const router = express.Router()
import { createUser , userLogin } from './controller/users.js'
import { verifyToken } from './middleware.js'
import { createTask } from './controller/task.js'

router.get("/welcome", (req , res) => {
    res.status(200).json({"message" : "Welcome to the flashbazaar System"})
})

router.post('/create/user' , createUser)
router.post('/login/user' , userLogin)
router.post('/task/create' , verifyToken ,  createTask)


export default router