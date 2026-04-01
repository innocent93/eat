/* eslint-disable react/prop-types */




const UserContainer = ({user,logout}) => {

// console.log(value);


  return (
    <div>
      {user ? (
        <>
          <p>Hello There, {user?.name?.toUpperCase()}</p>

          <button onClick={logout}>logout</button>
        </>
      ) : (
        <p>please login</p>
      )}
    </div>
  );
}

export default UserContainer