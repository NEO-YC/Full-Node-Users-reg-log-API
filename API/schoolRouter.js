const express=require('express');
const router=express.Router();

const controller=require('./schoolController');

const { authenticateToken } = require('../User/authMiddleware');


router.post('/', controller.create);
router.get('/', authenticateToken, controller.getAll);
router.get('/:id',authenticateToken, controller.getById);
router.put('/:id', controller.update);
router.delete('/:id', controller.delete);


module.exports=router;
