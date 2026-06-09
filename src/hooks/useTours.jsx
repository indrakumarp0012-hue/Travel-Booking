import { useState, useEffect } from "react";

function useTours() {
  const [tours, setTours] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setTours(data));
  }, []);

  return tours;
}

export default useTours;