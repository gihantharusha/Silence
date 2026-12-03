import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  updateDoc,
  where,
} from "firebase/firestore";
import { db } from "../../firebase";
import { getTimeAndDate } from "../../utils/getTimeAndDate";

const addTask = async (task) => {
  return await addDoc(collection(db, "task"), task)
    .then(() => {
      return {
        status: true,
      };
    })
    .catch((e) => {
      return {
        status: false,
        error: e.message,
      };
    });
};

const listenTask = (uid, callback) => {
  const unsub = onSnapshot(
    query(collection(db, "task"), where("uid", "==", uid)),
    (snapshot) => {
      const tasks = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(tasks);
    },
  );

  return unsub;
};

const completeATask = async (taskId) => {
  const { time, date } = getTimeAndDate();
  await updateDoc(doc(db, "task", taskId), {
    isComplete: true,
    dueDate: date,
    dueTime: time,
  });
};

const deleteTask = async(taskId)=>{
    await deleteDoc(doc(db, "task", taskId))
}

export { addTask, listenTask, completeATask, deleteTask };
