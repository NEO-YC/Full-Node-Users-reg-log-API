const mongoose= require('mongoose');


const schoolSchema=new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    address: {
        type: String,
        required: true
    },
    principal: {
        type: String,
        required: true
    },
    studentcount: {
        type: Number,
        required: true

    },
    establishedYear: {
        type: Number
    }

})


module.exports=mongoose.model('school',schoolSchema);