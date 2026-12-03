import NavBar from "../components/NavBar";
import TaskCard from "../components/TaskCard";
import AddIcon from "../assets/add.svg";
import DeleteIcon from "../assets/delete.svg";
import TickIcon from "../assets/tick.svg";
import NewDateIcon from "../assets/new-date.svg";
import FinishedDateIcon from "../assets/finished-date.svg";
import { useEffect, useState } from "react";
import AlertPlate from "../components/AlertPlate";
import Alert from "../components/Alert";
import WarningAlert from "../components/WarningAlert";

const Task = () => {
  const [isComplete, setIsComplete] = useState(false);
  const [showTick, setShowTick] = useState(false);
  const [showWarningAlert, setShowWarningAlert] = useState(false);
  const [showAddNewTaskForm, setAddNewTaskForm] = useState(false);
  const [selectedTask, setSelectedTask] = useState({});
  const [tasks, setTasks] = useState([]);

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    const unsub = listenTask(uid, (data) => {
      setTasks(data);
    });

    return unsub;
  }, []);

  const deleteFunction = async () => {
    await deleteTask(selectedTask.id);
    setShowWarningAlert(false);
  };

  return (
    <div className="container">
      <NavBar active={1} />
      {/* add new task  */}
      <div style={{ display: showAddNewTaskForm ? "block" : "none" }}>
        <AlertPlate
          compoent={<AddNewTask onClose={() => setAddNewTaskForm(false)} />}
        />
      </div>
      {/* delete alret  */}
      <div style={{ display: showWarningAlert ? "block" : "none" }}>
        <AlertPlate
          compoent={
            <WarningAlert
              negativeButtonFun={() => setShowWarningAlert(false)}
              positiveButtonFun={deleteFunction}
              title={"Are you sure?"}
              content={"Do you want to delete this task"}
              positiveButtonText={"Delete"}
              negativeButtonText={"Cancel"}
            />
          }
        />
      </div>
      {/* middle section */}
      <section className="section">
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid var(--stroke-color)",
          }}
        >
          <h1 className="section-title">Daily Tasks</h1>
          <div
            className="button icon-button"
            onClick={() => setAddNewTaskForm(true)}
          >
            <img src={AddIcon} alt="add" />
          </div>
        </div>
        <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          {tasks.map((task) => (
            <li
              key={task.id}
              onClick={() => {
                setSelectedTask(task);
                setIsComplete(task.isComplete);
              }}
            >
              <TaskCard
                title={task.title}
                content={task.content}
                createdDate={task.date}
                createdTime={task.time}
                isCompleted={task.isComplete}
                dueDate={task.dueDate}
                dueTime={task.dueTime}
              />
            </li>
          ))}
        </ul>
      </section>
      {/* right panel */}
      {/* <section className="section"> */}
      {Object.keys(selectedTask).length === 0 ? (
        // non selected output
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
            Select a task
          </h1>
        </div>
      ) : (
        <section className="section">
          {/* 0000 top secton  */}
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom: "1px solid var(--stroke-color)",
            }}
          >
            <h1 className="section-title">Task details</h1>
            {/* delete icon */}
            <div
              className="icon-button button"
              onClick={() => setShowWarningAlert(true)}
            >
              <img src={DeleteIcon} alt="delete" />
            </div>
          </div>
          {/* task infomation */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {!isComplete ? (
              /* complete check */
              <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                <label htmlFor="isCompleted">Is completed?</label>
                <div
                  style={{
                    width: 30,
                    height: 30,
                    backgroundColor: "var(--form-background-color)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    borderRadius: 10,
                    cursor: "pointer",
                    border: "2px solid var(--primary-color)",
                  }}
                  className="button"
                  onClick={async () => {
                    setShowTick(selectedTask.isComplete);
                    await completeATask(selectedTask.id);
                    setIsComplete(true);
                  }}
                >
                  {showTick ? (
                    <img src={TickIcon} alt="tick" style={{ width: 24 }} />
                  ) : (
                    ""
                  )}
                </div>
              </div>
            ) : (
              /* complete task tag */
              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <div
                  className="border-icon"
                  style={{ border: "2px solid var(--green-color)" }}
                >
                  <img src={TickIcon} alt="tick" />
                </div>
                <h1 style={{ color: "var(--green-color)" }}>Completed Task</h1>
              </div>
            )}
            {/* create date and due date */}
            <div style={{ display: "flex", gap: 8 }}>
              {/* created date */}
              <div
                style={{
                  width: "50%",
                  backgroundColor: "var(--form-background-color)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  padding: 10,
                  borderRadius: 10,
                }}
              >
                <img src={NewDateIcon} alt="new date" style={{ width: 24 }} />
                <p>Create At</p>
                <p className="down-opacity-text">{selectedTask.date}</p>
                <p className="down-opacity-text">{selectedTask.time}</p>
              </div>
              {/* due date */}
              {isComplete ? (
                <div
                  style={{
                    width: "50%",
                    backgroundColor: "var(--form-background-color)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 4,
                    padding: 10,
                    borderRadius: 10,
                  }}
                >
                  <img
                    src={FinishedDateIcon}
                    alt="finished date"
                    style={{ width: 24 }}
                  />
                  <p>Due At</p>
                  <p className="down-opacity-text">{selectedTask.dueDate}</p>
                  <p className="down-opacity-text">{selectedTask.dueTime}</p>
                </div>
              ) : (
                ""
              )}
            </div>
          </div>
          {/* task content */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              backgroundColor: "var(--form-background-color)",
              padding: 10,
              borderRadius: 10,
            }}
          >
            <h1 className="card-title">{selectedTask.title}</h1>
            <p style={{ whiteSpace: "pre-wrap" }}>{selectedTask.content}</p>
          </div>
        </section>
      )}
      {/* </section> */}
    </div>
  );
};

export default Task;

import CloseIcon from "../assets/close.svg";
import taskValidate from "../utils/taskValidate";
import { auth } from "../firebase";
import getUID from "../utils/uid";
import {
  addTask,
  completeATask,
  deleteTask,
  listenTask,
} from "../services/firestore/task";
import { getTimeAndDate } from "../utils/getTimeAndDate";

const AddNewTask = ({ onClose }) => {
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
      show: true,
      type: 1,
      alert: "Loading ...",
    });

    const { time, date } = getTimeAndDate();

    const task = {
      title,
      content,
      isComplete: false,
      time,
      date,
    };

    const validetInputsResult = taskValidate(task);

    if (validetInputsResult.status) {
      const newTask = { ...task, uid };

      const dataStoreResult = await addTask(newTask);

      if (dataStoreResult.status) {
        setTitle("");
        setContent("");
        setAlert({ show: false, type: 0, alert: "" });
        onClose();
      } else {
        setAlert({
          alert: dataStoreResult.error,
          type: 0,
          show: true,
        });
      }
    } else {
      setAlert({
        alert: validetInputsResult.error,
        type: 0,
        show: true,
      });
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--form-background-color)",
        padding: 16,
        borderRadius: 10,
        width: 500,
        height: 500,
        overflowY: "scroll",
      }}
    >
      {/* top section  */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "1px solid var(--stroke-color)",
        }}
      >
        <h1 className="section-title">Create a new Task</h1>
        {/* close button  */}
        <div className="icon-button button" onClick={onClose}>
          <img src={CloseIcon} alt="close" />
        </div>
      </div>
      {/* form  */}
      <div
        style={{
          padding: 10,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {/* alert  */}
        <div style={{ display: alert.show ? "block" : "none" }}>
          <Alert type={alert.type} alert={alert.alert} />
        </div>
        {/* title of task  */}
        <div className="input-field">
          <label htmlFor="title-of-task">Title</label>
          <input
            type="text"
            className="input"
            required
            name="title-of-task"
            value={title}
            onChange={(e) => {
              e.preventDefault();
              setTitle(e.target.value);
            }}
          />
        </div>

        {/* content of task  */}
        <div className="input-field">
          <label htmlFor="content">Content</label>
          <textarea
            name="content"
            className="input"
            required
            value={content}
            style={{ height: 300 }}
            onChange={(e) => {
              e.preventDefault();
              setContent(e.target.value);
            }}
          />
        </div>
        <button className="text-button button" onClick={onSubmit}>
          Save Task
        </button>
      </div>
    </div>
  );
};
