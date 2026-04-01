
import UserContainer from "./UserContainer";


const Navlink = () => {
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
          <UserContainer />
    </div>
  );
}

export default Navlink