import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";

const getUID =  () => {
  // const userId = auth.currentUser?.uid

  // return userId

  onAuthStateChanged(auth, (user) => {
    if (user) {
      const uid = user.uid;
      return uid
    } else {
    //   console.log("User not logged in");
    return "User not logged in"
    }
  });
};

export default getUID;
