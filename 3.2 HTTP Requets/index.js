import express from "express"
const app = express();
const port =3000;

app.get ("/" , (req , res) =>{
    res.send(`<h1>hello world</h1>`);
})
app.get ("/contact" , (req , res) =>{
    res.send(`<h1>Afnan kia hal hai</h1>`);
})
app.get ("/about" , (req , res) =>{
    res.send(`<h1> main theek tu suna </h1>`);
})

app.listen(3000, () =>{
    console.log(`server is runing port ${port}.`);
})