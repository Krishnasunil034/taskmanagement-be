const express = require('express')
const { registerUser, getUserDetails, deleteUser, editUser } = require('./controller/AuthController')

const router = express.Router()

router.post('/registerUser',registerUser)

router.get('/getUserDetails',getUserDetails)

router.delete('deleteUser/:id',deleteUser)

router.put('/editUser/:id',editUser)

module.exports = router

