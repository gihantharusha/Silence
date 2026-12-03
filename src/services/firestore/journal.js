import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../firebase";

const addJournal = async (journal) => {
  return await addDoc(collection(db, "journal"), journal)
    .then(() => {
      return { status: true };
    })
    .catch((e) => {
      return { status: false, error: e.message };
    });
};

const listentJournal = (uid, callback) => {
  const unsub = onSnapshot(
    query(collection(db, "journal"), where("uid", "==", uid)),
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

const deleteJournal = async(journalId) =>{

  await deleteDoc(doc(db, "journal", journalId))

}

export { addJournal, listentJournal, deleteJournal };
