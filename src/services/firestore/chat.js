import {
  addDoc,
  collection,
  doc,
  getDoc,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
} from "firebase/firestore";
import { db } from "../../firebase";

const getChatDocId = (firstUID, secondUID) =>
  [firstUID, secondUID].filter(Boolean).sort().join("");

const sendMessage = async (message) => {
  const sortedDocId = getChatDocId(message.senderUID, message.reciverUID);

  if (!sortedDocId) {
    return { status: false, error: "Missing chat participants." };
  }

  try {
    await setDoc(
      doc(db, "chat", sortedDocId),
      {
        participants: [message.senderUID, message.reciverUID],
        updatedAt: serverTimestamp(),
      },
      { merge: true },
    );

    await addDoc(collection(db, "chat", sortedDocId, "messages"), {
      ...message,
      stamp: message.stamp || serverTimestamp(),
    });

    return { status: true };
  } catch (e) {
    return { status: false, error: e.message };
  }
};

const checkIsChatAlreadyStarted = async (fUID, mUID) => {
  const sortedDocId = getChatDocId(fUID, mUID);

  try {
    const snapshot = await getDoc(doc(db, "chat", sortedDocId));
    return { status: snapshot.exists() };
  } catch (e) {
    return { status: false, error: e.message };
  }
};

const listenMessages = (firstUID, secondUID, callback) => {
  const sortedDocId = getChatDocId(firstUID, secondUID);

  if (!sortedDocId) {
    callback([]);
    return () => {};
  }

  const messagesQuery = query(
    collection(db, "chat", sortedDocId, "messages"),
    orderBy("stamp"),
  );

  return onSnapshot(messagesQuery, (snapshot) => {
    callback(
      snapshot.docs.map((messageDoc) => ({
        id: messageDoc.id,
        ...messageDoc.data(),
      })),
    );
  });
};

export { sendMessage, checkIsChatAlreadyStarted, listenMessages };
