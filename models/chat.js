const mongoose = require("mongoose") ;


const chatSchema = new mongoose.Schema({
    from :{
        type :String,
        require : true
    },
    to :{
        type : String,
        required  : true
    },
    message :{
        type : String,
        maxLength : [50, "message size should be within 50 characters"]
    },
    created_at:{
        type : Date
    },
    updated_at :{
        type : Date
    }
})


const ChatRepo =  mongoose.model("Chat", chatSchema);

module.exports = ChatRepo;