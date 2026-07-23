import React, { useState } from "react";
import { useNavigate ,useLocation   } from "react-router-dom";
import axios from "axios";

const Update = () => {

  const [book, setbook] = useState({
    title: "",
    desc: "",
    price: null,
    cover: "",
  });

  const navigate = useNavigate();
  const location = useLocation()
  console.log(location)
  const bookId =location.pathname.split("/")[2]
 
  const handleChange = (e) => {
    setbook(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleClick = async (e) => {
    e.preventDefault();

    try {
      await axios.put("http://localhost:8800/book" + bookId , book);
      navigate("/");
    } catch(err) {
      console.log(err);
    }
  };

  console.log(book);

  return (
    <div className="form">

      <h1>update new book</h1>

      <input 
        type="text"
        placeholder="title"
        onChange={handleChange}
        name="title"
      />

      <input 
        type="text"
        placeholder="desc"
        onChange={handleChange}
        name="desc"
      />

      {/* <input 
        type="number"
        placeholder="price"
        onChange={handleChange}
        name="price"
      /> */}

      <input 
        type="text"
        placeholder="cover"
        onChange={handleChange}
        name="cover"
      />

      <button onClick={handleClick}>
        Update 
      </button>

    </div>
  );
};

export default Update;