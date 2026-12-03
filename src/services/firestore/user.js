import {
  collection,
  doc,
  getDoc,
  getDocs,
  query,
  setDoc,
  where,
} from "firebase/firestore";
import { db } from "../../firebase";

const addUser = async (user) => {
  try {
    await setDoc(doc(db, "user", user.uid), user);
    return { status: true };
  } catch (e) {
    return { status: false, error: e.message };
  }
};

const checkUserExistFromUid = async (uid) => {
  try {
    const snapshot = await getDoc(doc(db, "user", uid));

    if (snapshot.exists()) {
      return {
        status: true,
        content: "user exists",
      };
    } else {
      return {
        status: false,
        error: "Please sign up!",
      };
    }
  } catch (e) {
    return {
      status: false,
      error: e.message,
    };
  }
};

const getUserDataFromUid = async (uid) => {
  try {
    const snapshot = await getDoc(doc(db, "user", uid));
    return {
      status: true,
      user: snapshot.data(),
    };
  } catch (e) {
    return {
      status: false,
      error: e.message,
    };
  }
};

const checkAlreadyUserNameExists = async (userName) => {
  try {
  const snapshot = await getDocs(
    query(collection(db, "user"), where("userName", "==", userName)),
  );

  if (!snapshot.empty) {
    return {
      status: false,
      error: "User name is already exists!",
    };
  }

  return { status: true };
  } catch (e) {
  return {
    status: false,
    error: e.message,
  };
  }
};


// const updateProfile = async()

export { addUser, getUserDataFromUid, checkUserExistFromUid, checkAlreadyUserNameExists };
