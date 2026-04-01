/* eslint-disable no-unused-vars */
import { useEffect, useState } from "react";

const url = "http://localhost:5000/api/food/list";
const FetchUrl = () => {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(`${url}`);
        const users = await response.json();
        console.log(users?.data);
        
        setUsers(users);
      } catch (error) {
        console.log(url);
      }
    };
    fetchData();
  }, []);
  return (
    <section>
      <h3>github users </h3>
      <ul className="users">
        {users.map((user) => {
          const { id, name,price,category,image,description } = user;
          console.log(url);

          return (
            <li key={id}>
              <img src={image} alt="images" />
              <div>
                <h2>{name}</h2>
                <h2>
                  {price}
                </h2>
                <h2>
                  {description}
                </h2>
                <h2>
                  {category}
                </h2>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
};
export default FetchUrl;
