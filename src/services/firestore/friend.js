import {
  addDoc,
  collection,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";
import { db } from "../../firebase";

const searchFriends = async (userName) => {
  const searchTerm = userName.trim();
  if (!searchTerm) {
    return [];
  }

  const snapshot = await getDocs(
    query(
      collection(db, "user"),
      where("userName", ">=", searchTerm),
      where("userName", "<=", searchTerm + "\uf8ff"),
      limit(10),
    ),
  );
  return snapshot.docs.map((userDoc) => ({
    id: userDoc.id,
    ...userDoc.data(),
  }));
};

const addFriend = async (friend) => {
  return await addDoc(collection(db, "friend"), friend)
    .then(() => ({ status: true }))
    .catch((e) => ({ status: false, error: e.message }));
};

const listenFriends = (uid, callback) => {
  const unsub = onSnapshot(
    query(collection(db, "friend"), where("uid", "==", uid)),
    (snapshot) => {
      const friends = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      callback(friends);
    },
  );

  return unsub;
};

const checkMeAlreadyExistsAsAFriend = async (mUID, fUID) => {
  const snapshot = await getDocs(
    query(
      collection(db, "friend"),
      where("fUID", "==", mUID),
      where("uid", "==", fUID),
    ),
  );

  if (snapshot.docs.length === 0) {
    return { status: false };
  } else {
    return { status: true };
  }
};

export {
  searchFriends,
  addFriend,
  listenFriends,
  checkMeAlreadyExistsAsAFriend,
};
