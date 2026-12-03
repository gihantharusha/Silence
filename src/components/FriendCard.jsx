import PersonIcon from "../assets/person.svg";

const FriendCard = ({
  userName,
  headline,
  showAddFriendButton,
  addFriendFun,
}) => {
  return (
    <div className="card" style={{ display: "flex" }}>
      <div style={{ width: "100%", display: "flex", padding: 10, gap: 16 }}>
        {/* profile icon   */}
        <div
          className="border-icon"
          style={{ border: "var(--border)", padding: 10, borderRadius: 100 }}
        >
          <img src={PersonIcon} alt="profile" />
        </div>
        {/* text content  */}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          <h1 className="card-title">{userName}</h1>
          {/* <p style={{ opacity: 0.5 }}>{headline}</p> */}
        </div>
      </div>
      {showAddFriendButton ? (
        <button className="text-button button" onClick={addFriendFun}>
          Add as a friend
        </button>
      ) : (
        ""
      )}
    </div>
  );
};

export default FriendCard;
