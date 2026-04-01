/* eslint-disable no-undef */
import useFetch from "./useFetch";

const url = "http://localhost:5000/api/food/list";

const FetchData = () => {
  // orders matters
  //don't palce user jsx befoe loading or error

  const { isLoading, isError, data } = useFetch(url);
console.log(data);

  if (isLoading) {
    return <h2>Loading...</h2>;
  }
  if (isError) {
    return <h1>there was an error in the code</h1>;
  }
  const { _id, price, name, category, image } = data;
  
  


  return (
    <div className="list add flex-col">
      <p>All Food List</p>
      <div className="list-table">
        <div className="list-table-format title">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b>Action</b>
        </div>
        {data.map((item, index) => {
          return (
            <div key={index} className="list-table-format">
              <img src={`${url}/images/`+image} alt="" />
              <p>{name}</p>
              <p>{category}</p>
              <p>{price}</p>
              
              <p className="cursor" onClick={removeFood(_id)}>
                X
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default FetchData;
