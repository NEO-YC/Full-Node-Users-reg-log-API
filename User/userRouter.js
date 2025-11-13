import { Router } from 'express';

const router=Router();


import { register, login } from './userController';

router.post('/register', register);

router.post('/login',login);

export default router;






// const express=require('express');

// const router=express.Router();


// const controller = require('./userController');

// router.post('/register', controller.register);

// router.post('/login',controller.login);

// module.exports = router;