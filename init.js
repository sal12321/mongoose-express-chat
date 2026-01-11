const mongoose = require("mongoose");
const chatRepo = require("./models/chat.js")

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/chat")
}

main().then( (res) =>{
    console.log("connection sucess with db");

})
.catch((err) =>{
    console.log("error in connection with db")
})

let allChats = [
  {
    "from": "user1@example.com",
    "to": "user2@example.com",
    "message": "Hey, how are you doing today?",
    "created_at": "2025-01-10T10:00:00Z"
  },
  {
    "from": "user2@example.com",
    "to": "user1@example.com",
    "message": "I'm doing great, thanks for asking! How about you?",
    "created_at": "2025-01-10T10:05:00Z"
  },
  {
    "from": "user1@example.com",
    "to": "user2@example.com",
    "message": "I'm good too. Are we still on for dinner tonight?",
    "created_at": "2025-01-10T10:10:00Z"
  }
]

chatRepo.insertMany(allChats);
