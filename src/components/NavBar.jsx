import TaskIcon from "../assets/task.svg";
import BookIcon from "../assets/book.svg";
import ChatIcon from "../assets/chat.svg";
import ProfileIcon from "../assets/person.svg";
import {  useNavigate } from "react-router-dom";
;

const NavBar = ({ active }) => {
  const navigate = useNavigate();

  const userName = sessionStorage.getItem("userName");


  return (
    <nav className="nav">
      <h1 className="nav-bar-title">Silence</h1>
      <ul>
        <li
          className={`nav-item   ${active === 1 ? "nav-active" : ""}`}
          onClick={() => navigate(`/task/${userName}`)}
        >
          <img src={TaskIcon} alt="task icon" /> <p>My Task</p>{" "}
        </li>
        <li
          className={`nav-item   ${active === 2 ? "nav-active" : ""}`}
          onClick={() => navigate(`/journal/${ userName }`)}
        >
          <img src={BookIcon} alt="task icon" /> <p>Journal</p>{" "}
        </li>
        <li
          className={`nav-item   ${active === 3 ? "nav-active" : ""}`}
          onClick={() => {
            navigate(`/chats/${userName}`);
          }}
        >
          <img src={ChatIcon} alt="task icon" /> <p>Chats</p>{" "}
        </li>
        <li
          className={`nav-item   ${active === 4 ? "nav-active" : ""}`}
          onClick={() => {
            navigate(`/profile/${userName}`);
          }}
        >
          <img src={ProfileIcon} alt="task icon" /> <p>Profile</p>{" "}
        </li>
      </ul>
    </nav>
  );
};

export default NavBar;
