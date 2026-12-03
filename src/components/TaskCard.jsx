import TickIcon from "../assets/tick.svg";

const TaskCard = ({
  title,
  content,
  createdDate,
  createdTime,
  isCompleted,
  dueDate,
  dueTime,
}) => {
  return (
    <div
      className="card"
      style={{ backgroundColor: "var(--form-background-color)" }}
    >
      <div
        style={{
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 className="card-title">{title}</h1>
        {isCompleted ? (
          <div
            style={{ border: "2px solid var(--green-color)" }}
            className="border-icon"
          >
            <img src={TickIcon} alt="tick" />
          </div>
        ) : (
          ""
        )}
      </div>
      <p style={{ whiteSpace: "pre-wrap" }}> {content}</p>
    </div>
  );
};

export default TaskCard;
