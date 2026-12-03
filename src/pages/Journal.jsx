import NavBar from "../components/NavBar";
import AddIcon from "../assets/add.svg";
import DeleteIcon from "../assets/delete.svg";
import CloseIcon from "../assets/close.svg";
import JournalCard from "../components/JournalCard";
import AlertPlate from "../components/AlertPlate";
import WarningAlert from "../components/WarningAlert";
import { useEffect, useState } from "react";

const Journal = () => {
  const [showWarningAlert, setShowWarningAlert] = useState(false);
  const [showAddNewJournal, setaddnewJournal] = useState(false);
  const [journals, setJournals] = useState([]);
  const [selectedJournal, setSelectedJournal] = useState({});

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    const unsub = listentJournal(uid, (data) => {
      setJournals(data);
    });

    return unsub;
  }, []);

  // const deleteFunction = async () => {
  //   await deleteTask(selectedTask.id);
  //   setShowWarningAlert(false);
  // };

  const deleteFunction = async () => {
    await deleteJournal(selectedJournal.id);
    setShowWarningAlert(false);
  };

  return (
    <div className="container">
      <NavBar active={2} />
      {/* add new journal  */}
      <div style={{ display: showAddNewJournal ? "block" : "none" }}>
        <AlertPlate
          compoent={<AddNewJournal onClose={() => setaddnewJournal(false)} />}
        />
      </div>
      {/* warning alert  */}
      <div style={{ display: showWarningAlert ? "block" : "none" }}>
        <AlertPlate
          compoent={
            <WarningAlert
              title={"Are you sure?"}
              content={"Do you want to delete this journal"}
              negativeButtonText={"Cancel"}
              positiveButtonText={"Delete"}
              negativeButtonFun={() => setShowWarningAlert(false)}
              positiveButtonFun={deleteFunction}
            />
          }
        />
      </div>
      {/* middle panel  */}
      <section className="section">
        {/* top section  */}
        <div
          style={{
            display: "flex",
            width: "100%",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "var(--border)",
          }}
        >
          <h1 className="section-title">Your journals</h1>
          {/* add button  */}
          <div
            className="icon-button button"
            onClick={() => setaddnewJournal(true)}
          >
            <img src={AddIcon} alt="add" />
          </div>
        </div>
        {/* journal card  */}
        <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {journals.map((journal) => (
            <li key={journal.id} onClick={() => setSelectedJournal(journal)}>
              <JournalCard
                title={journal.title}
                content={journal.content}
                bg={journal.bg}
              />
            </li>
          ))}
        </ul>
      </section>

      {Object.keys(selectedJournal).length === 0 ? ( // non selected output
        <div
          style={{
            display: "flex",
            width: "40%",
            height: "100vh",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <h1 className="section-title" style={{ opacity: 0.5 }}>
            Select a journal
          </h1>
        </div>
      ) : (
        /* right panel  */

        <section className="section">
          {/* top section  */}
          <div
            style={{
              display: "flex",
              width: "100%",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "var(--border)",
            }}
          >
            <h1 className="section-title">Journal details</h1>
            {/* delete icon  */}
            <div
              className="icon-button button"
              onClick={() => setShowWarningAlert(true)}
            >
              <img src={DeleteIcon} alt="delete" />
            </div>
          </div>
          {/* journal card  */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              padding: 10,
              background:
                journalCardBackgroundCreate(selectedJournal.bg) ||
                journalCardBackgroundCreate(colors[0].color),
              borderRadius: 10,
            }}
          >
            {/* journal content  */}
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              <h1
                className="card-title"
                style={{
                  fontFamily: `"Caveat", cursive`,
                  fontSize: 20,
                  fontWeight: 700,
                }}
              >
                {selectedJournal.title}
              </h1>
              <p
                style={{
                  fontFamily: `"Caveat", cursive`,
                  fontSize: 18,
                  fontWeight: 500,
                  whiteSpace: "pre-wrap",
                }}
                className="paper"
              >
                {selectedJournal.content}
              </p>
            </div>
            {/* footer of journal  */}
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                width: "100%",
                opacity: 0.5,
              }}
            >
              <p style={{ fontFamily: `"Caveat", cursive` }}>
                {selectedJournal.date}
              </p>
              <p style={{ fontFamily: `"Caveat", cursive` }}>
                {selectedJournal.time}
              </p>
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Journal;

import journalCardBackgroundCreate from "../utils/journalCardBackgroundCreate";
import colors from "../constants/colorsForMoods";
import Alert from "../components/Alert";
import journals from "../constants/data/journal";
import {
  addJournal,
  deleteJournal,
  listentJournal,
} from "../services/firestore/journal";
import { getTimeAndDate } from "../utils/getTimeAndDate";
import { serverTimestamp } from "firebase/firestore";

const AddNewJournal = ({ onClose }) => {
  const [bg, setBG] = useState(colors[0].color);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [alert, setAlert] = useState({
    alert: "",
    type: 0,
    show: false,
  });

  const uid = sessionStorage.getItem("uid");

  const onSubmit = async () => {
    setAlert({
      alert: "Loading...",
      type: 1,
      show: true,
    });

    if (title === "" || content === "") {
      setAlert({
        alert: "Please fill the all fields!",
        type: 0,
        show: true,
      });
    } else {
      const { time, date } = getTimeAndDate();

      const journal = {
        title,
        content,
        date,
        time,
        stamp: serverTimestamp(),
        bg,
        uid,
      };

      const resultOfSaveJournal = await addJournal(journal);

      if (resultOfSaveJournal.status) {
        setTitle("");
        setContent("");
        setBG(colors[0].color);
        setAlert({ show: false });
        onClose();
      } else {
        setAlert({ show: true, alert: resultOfSaveJournal.error, type: 0 });
      }
    }
  };

  return (
    <div
      style={{
        height: 500,
        width: 500,
        backgroundColor: "var(--form-background-color)",
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        padding: 16,
        overflowY: "scroll",
      }}
    >
      {/* header section  */}
      <div
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "var(--border)",
        }}
      >
        <h1 className="section-title">Write a new journal</h1>
        {/* close icon  */}
        <div className="icon-button button" onClick={onClose}>
          <img src={CloseIcon} alt="close" />
        </div>
      </div>
      {/* journal form  */}
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          gap: 16,
          padding: 10,
        }}
      >
        {/* alert  */}
        <div style={{ display: alert.show ? "block" : "none" }}>
          <Alert type={alert.type} alert={alert.alert} />
        </div>
        {/* title input  */}
        <div className="input-field">
          <label htmlFor="title">Title</label>
          <input
            type="text"
            name="title"
            className="input"
            style={{
              background: journalCardBackgroundCreate(bg),
              fontFamily: `"Caveat", cursive`,
              fontWeight: 800,
              fontSize: 20,
            }}
            onChange={(e) => {
              e.preventDefault();
              setTitle(e.target.value);
            }}
          />
        </div>
        {/* content input  */}
        <div className="input-field">
          <label htmlFor="content">Content</label>
          <textarea
            type="text"
            name="content"
            className="input paper"
            style={{
              height: 300,
              background: journalCardBackgroundCreate(bg),
              transition: "500ms",
              fontFamily: `"Caveat", cursive`,
              fontWeight: 500,
              fontSize: 18,
            }}
            onChange={(e) => {
              e.preventDefault();
              setContent(e.target.value);
            }}
          />
        </div>
        <div>
          <ul
            style={{
              display: "flex",
              width: "100%",
              overflowX: "scroll",
              padding: 10,
              gap: 16,
            }}
          >
            {colors.map((mood) => (
              <li
                key={mood.color}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  alignItems: "center",
                  gap: 8,
                  cursor: "pointer",
                  border: bg === mood.color ? "var(--border)" : "none",
                  padding: bg === mood.color ? 10 : 0,
                  borderRadius: 10,
                }}
                className="button"
                onClick={() => setBG(mood.color)}
              >
                <div
                  style={{
                    width: 60,
                    height: 60,
                    backgroundColor: mood.color,
                    borderRadius: 100,
                  }}
                />
                <p>{mood.mood}</p>
              </li>
            ))}
          </ul>
        </div>
        <button className="text-button button" onClick={onSubmit}>
          Write journal
        </button>
      </div>
    </div>
  );
};
