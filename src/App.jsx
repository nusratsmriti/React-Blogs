import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Blogs from "./components/Blogs/Blogs";

function App() {
  const [bookmarked,setBookmarked] = useState([]);

  const handleBookMark=(blog) => {
    setBookmarked([...bookmarked, blog]);
 
  }

  const [reading, setReading] = useState(0);

  const handleMarkAsRead = (time ,id) => {
    setReading(reading + time);
    handleRemoveFormBookmark(id)
  
    
  }

  const handleRemoveFormBookmark = (id) => {
    const remainingBookmark = bookmarked.filter(marked => marked.id !== id);
    setBookmarked(remainingBookmark);
    
  }

  return (
    <>
      <Navbar></Navbar>

      <div className="mainContainer flex ">
        <div className="leftContainer w-[70%] text-center">
          <Blogs
            handleBookMark={handleBookMark}
            handleMarkAsRead={handleMarkAsRead}
          ></Blogs>
        </div>
        <div className="rightContainer  w-[30%]">
          <h1>Reading Time: {reading}</h1>
          <h1>Book Mark :{bookmarked.length}</h1>
          {bookmarked.map((marked) => (
            <p className="text-xl text-blue-800   bg-gray-100 p-2 m-2">{marked.title}</p>
          ))}
        </div>
      </div>
    </>
  );
}

export default App;
