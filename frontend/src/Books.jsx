import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
const Books = () => {
  const [books, setbooks] = useState([]);

  useEffect(() => {
    const fetchAllBooks = async () => {
      try {
        const res = await axios.get("http://localhost:8800/book");
        setbooks(res.data);
        console.log(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchAllBooks();
  }, []);

  const handleDelete =async (id)=> {

   try{
await axios.delete(`http://localhost:8800/book/${id}`);
     
   }
   catch(err){
      console.log(err)
   }
   }



  return (
    <div>
      <h1>Lama Book Shop</h1>

      <div className="books">
        {books.map((book) => (
          <div className="book" key={book.id}>
            <h2>{book.title}</h2>
            <p>{book.desc}</p>
            {/* <span>{book.price}</span> */}
            <button className="delete" onClick={()=>handleDelete(book.id)}> delete</button>
            <button className="update"> <Link to={`/Update/${book.id}`}> update </Link> </button>
          </div>
        ))}
      </div>
      <button>  
   <Link to="/Add">Add new book</Link>
      </button>
    </div>
  );
}
export default Books;