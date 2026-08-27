import express from "express"

const app=express();
app.use(express.static("public"))

app.get("/", (req, res)=>{
    res.send("Hello world");
})

app.get("/api", (req, res)=>{
    res.json({message: "Working"})
})

app.get("/api/users", (req, res)=>{
    const users=[
        {name:"Deepa", age:22},
        {name:"John", age:25},
        {name:"Alice", age:30}
    ]
    res.json(users);
})

app.get("*name", (req, res)=>{
    res.send("public/index.html", {root: __dirname})
})

app.listen(3000, ()=>{
    console.log("Server is running on port 3000");
})