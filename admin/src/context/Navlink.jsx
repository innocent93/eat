/* eslint-disable react/prop-types */
import UserContainer from "./UserContainer";


const Navlink = ({user,logout}) => {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap:"80px"
      }}
    >
      <ul style={{ listStyle: "none", display: "flex" }}>
        <li>
          <a href="#">Home</a>
        </li>
        <li>
          <a href="#">About</a>
        </li>
      </ul>
          <UserContainer user={user} logout={ logout} />
    </div>
  );
}

export default Navlink