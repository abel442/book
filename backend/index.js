//  fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
//  .then(response =>response.json()) 
//  .then(data => console.log(data.id))
//  .catch(error => console.error(error));


//   fetchData();
//  async function fetchData() {
//     try{

//         const pokemonName=document.getElementById("pokemonName").value.toLowerCase();
//         const response =await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemonName}`);
    
//       if(!response.ok){
//         throw new Error("Network response was not ok");
//       }
//      const data= await response.json();
//    const pokemonsprite=data.sprites.front_default;
//    const imgElement =document.getElementById("pokemonsprite");

//    imgElement.src = pokemonsprite;
//    imgElement.style.display ="block";

//     }
//     catch(error){
//         console.error(error);
//     }
//  }  
          
 import mysql from "mysql"
import express from "express"
import cors from "cors";

const app = express()
app.use(cors());
app.use(express.json());

const db =mysql.createConnection({

  host:"localhost",
  user:"root",
  password:"pino123",
  database:"testing"
})

app.get("/", (req,res)=>{
  res.json("hello this is backend")
})

app.get("/book",(req,res)=>{
  const q ="SELECT * FROM book;"
  db.query (q,(err,data)=>{
    if(err) return res.json(err)
      return res.json(data)
  })
})
app.post("/book",(req,res)=>{
  const q ="INSERT INTO book ( `title` ,`desc`,`cover`)VALUES (?)"
  const values = [
 req.body.title,
 req.body.desc,

//  req.cody.price,
 req.body.cover,
 
  ];
  db.query(q,[values] , (err,data)=>{
    if(err) return res.json(err);
      return res.json(data)

  })
})
app.delete("/book/:id", (req, res) => {
  const bookId = req.params.id;

  const q = "DELETE FROM book WHERE id = ?";

  db.query(q, [bookId], (err, data) => {
    if (err) return res.json(err);

    return res.json("Book deleted successfully");
  });
});

app.put("/book/:id", (req, res) => {
  const bookId = req.params.id;

  const q = "UPDATE book  SET `title` =?, `desc`= ? ,`cover` = ? WHERE id = ?";
  

  const values=[

     req.body.title,
 req.body.desc,

//  req.cody.price,
 req.body.cover,
  ]
  db.query(q, [...values,bookId], (err, data) => {
    if (err) return res.json(err);

    return res.json("Book updated successfully");
  });
});

app.listen(8800,()=>{

  console.log("connected to backend")
})