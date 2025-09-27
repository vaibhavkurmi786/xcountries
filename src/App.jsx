import React, { useEffect, useState } from "react";
import "./App.css";

const App = () => {
  const [data, setData] = useState([]);

  const fetchData = async () => {
    try {
      const response = await fetch(
        "https://xcountries-backend.labs.crio.do/all"
      );
      const result = await response.json();
      setData(result);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      console.log("Fetch attempt finished");
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  
  return (
    <div id="container">
      {data.map((e) => {
        return (
          <div id="box" >
            <img width={100} src={e.flag} alt={e.abbr} />
            {e.name}
          </div>
        );
      })}
    </div>
  );
};

export default App;
