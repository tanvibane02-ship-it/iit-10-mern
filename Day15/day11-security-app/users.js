const express = require('express')
const db = require('./db')
const router = express.Router()
const jwt = require('jsonwebtoken')
require('dotenv').config()
const {success, error} = require('./util')
const {authenticate, authorize} = require('./auth')
const bcrypt = require('bcrypt')

// POST /users/signin
//  req     body { email, password }
//  resp    status: success, data: {token, user details}
//       OR status: error, message: "Invalid email or password"
router.post("/signin", async (req, res) => {
    // get email & passwd from req body validate it in database
    const {email, password} = req.body
    const sql = "SELECT * FROM users WHERE email=?"
    const [rows] = await db.execute(sql, [email])
    // if no user found in db for given email, return error
    if (rows.length == 0) {
        res.json(error("Invalid email or password"))
        return
    }
    // if user found in db, compare its password
    const user = rows[0]
    const encPasswd = user.passwd // from db
    const isMatched = await bcrypt.compare(password, encPasswd)
    if(isMatched) {
        // if password match, create jwt token and return it to client
        const token = jwt.sign({id: user.id, role: user.role}, process.env.JWT_SECRET)
        res.json(success({token, id: user.id, name: user.name, email: user.email}))
    } else
        // if password doesn't match, return error
        res.json(error("Invalid email or password"))
})

router.patch("/changepasswd/:newpasswd", authenticate, async(req, res) => {
    const sql = "UPDATE users SET passwd=? WHERE id=?"
    const encPasswd = await bcrypt.hash(req.params.newpasswd, 10)
    const [results] = await db.execute(sql, [encPasswd, req.user.id])
    res.json(success(`Password changed: ${results.affectedRows}`))
})

router.get("/profile", authenticate, async(req, res) => {
    const sql = "SELECT * FROM users WHERE id=?"
    const [rows] = await db.execute(sql, [req.user.id])
    const user = {...rows[0], passwd: "*********"}
    //delete user["passwd"]
    res.json(user)
})

module.exports = router
