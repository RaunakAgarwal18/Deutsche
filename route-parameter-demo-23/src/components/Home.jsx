import { useEffect, useState } from "react";
import BlogList from "./BlogList"; 
import useFetch from "../useFetch";


const Home = () => {
  const { error, isPending, data: shares } = useFetch('http://localhost:8088/shares')
  
  return (
    <div className="home">
      { error && <div>{ error }</div> }
      { isPending && <div>Loading...</div> }
      { shares && <BlogList shares={shares} /> }
    </div>
  );
}
 
export default Home;
