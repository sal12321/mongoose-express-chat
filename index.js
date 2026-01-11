const express = require("express") ;
const app = express();
const mongoose = require("mongoose");
const path = require("path")
const methodOverride = require("method-override");

const chatRepo = require("./models/chat.js")
const port = 8080 ;



app.set("view engine" , "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.urlencoded({extended :  true}));
app.use(methodOverride("_method"))
// parse the url encoded data



app.listen(port , () =>{
    console.log("hii")
})

async function main(){
    await mongoose.connect("mongodb://127.0.0.1:27017/chat")
}

main().then( (res) =>{
    console.log("connection sucess with db");

})
.catch((err) =>{
    console.log("error in connection with db")
})



app.get("/" , (req , res) =>{
    res.send("this is root directory")
})

// index route
app.get("/chats" , async (req, res)=>{
   let chats = await chatRepo.find();

   res.render("index.ejs" , {chats});
})


app.get("/chats/new" ,  (req , res)=>{
    res.render("newChat.ejs");
})

app.get("/chats/:id/edit" , async (req, res) =>{


    const {id} = req.params;
    console.log(id)
    let oldChat = await chatRepo.findById(id);
    res.render("editChat.ejs", {oldChat});

// send the chat to editChat page and from there edit and save

})


app.post("/chats" ,  (req,res) =>{
let {from , to , message } = req.body;
let newChat = new chatRepo({
    from : from ,
    to : to ,
    message :  message,
    created_at : new Date()  })

 newChat.save()
 .then((res) =>{
    console.log("new chat added");
 })
 .catch((err) =>{
    console.log(err);
 })

 res.redirect("/chats");

})

//PUT METHODS

app.put("/chats/:id" , async (req , res) =>{

    const {id} = req.params ;
    let {newMessage} = req.body;

    let updatedChat =  await chatRepo.findByIdAndUpdate(id , 
        {message : newMessage , updated_at : new Date()},
        {runValidators : true , new:true}
    
    );


    console.log(updatedChat);
    res.redirect("/chats")

})

app.delete("/delete/:id" , async (req, res) =>{

    const {id} = req.params;
   let dltChat = await chatRepo.findByIdAndDelete(id , {new : true});
   console.log(dltChat);

   res.redirect("/chats");
})
