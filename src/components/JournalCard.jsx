import getMoodDataFromMood from "../utils/getMoodDataFromMood";
import journalCardBackgroundCreate from "../utils/journalCardBackgroundCreate";

const JournalCard = ({ title, content, bg }) => {
  return (
    <div
      className="card journal-card"
      style={{ background: journalCardBackgroundCreate(bg) ||  journalCardBackgroundCreate("#76552F") }}
    >
      {/* <div>
        <span>{getMoodDataFromMood("happy")[0].icon}</span>
        <p>{getMoodDataFromMood("happy")[0].mood}</p>
      </div> */}
      <h1 className="card-title" style={{ fontFamily: `"Caveat", cursive` }}>
        {title}
      </h1>
      <p style={{ fontFamily: `"Caveat", cursive` }}>{content}</p>
    </div>
  );
};

export default JournalCard;
