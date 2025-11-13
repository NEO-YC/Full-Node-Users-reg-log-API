require('dotenv').config(); 

const express = require('express');
const mongoose = require('mongoose');
const app = express();
app.use(express.json());



const uri = process.env.MONGO_URI;
const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

mongoose.connect(uri, clientOptions)
    .then(() => console.log('✅ MongoDB connected'))
    .catch(err => console.error('❌ MongoDB connection error:', err));



    const userRouter = require("./User/userRouter").default;
app.use('/users', userRouter);

const schoolRouter = require("./API/schoolRouter");
app.use('/schools', schoolRouter);




const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
