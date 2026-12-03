const ChatBubble = ({ message, time, date, isMine }) => {
  return (
    <div
      className="chat-bubble"
      style={
        isMine
          ? {
              marginLeft: "auto",
              backgroundColor: "var(--primary-color, #6c63ff)",
            }
          : undefined
      }
    >
      <p>{message}</p>
      <div>
        <p style={{ fontSize: 12 }}>{time}</p>
        {/* <p>{date}</p> */}
      </div>
    </div>
  );
};

export default ChatBubble;
