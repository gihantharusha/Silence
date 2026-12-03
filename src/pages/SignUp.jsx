import { Link, useNavigate } from "react-router-dom";
import SileceIcon from "../assets/icon.ico";
import { useState } from "react";
import Alert from "../components/Alert";
import signUpValidate from "../utils/signUpValidate";
import { googleSignIn } from "../services/auth/googleAuth";
import {
  addUser,
  checkAlreadyUserNameExists,
} from "../services/firestore/user";

const SignUp = () => {
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [headline, setHeadline] = useState("");
  const [birthday, setBirthday] = useState("");
  const [alert, setAlert] = useState({
    alert: "",
    type: 0,
    show: false,
  });

  const navigate = useNavigate();

  const submitButtonClicked = async () => {
    //show loading action

    setAlert({
      type: 1,
      show: true,
      alert: "Loading ...",
    });

    const user = {
      name,
      headline,
      userName,
      birthday,
    };

    //input validations

    const validateResult = signUpValidate(user);

    if (!validateResult.status) {
      setAlert({
        type: 0,
        show: true,
        alert: validateResult.error,
      });
    } else {
      //check user name is already exists
      const checkUserNameAlreadyExistsResult = await checkAlreadyUserNameExists(
        user.userName,
      );

      if (checkUserNameAlreadyExistsResult.status) {
        //google sign in

        const signInResult = await googleSignIn();

        if (signInResult.status) {
          const newUser = { ...user, uid: signInResult.user.uid };

          //store user data in firestore

          const storeUserInDatabaseResult = await addUser(newUser);

          if (storeUserInDatabaseResult.status) {
            setAlert({
              show: true,
              alert: "Sign up successfull!",
              type: 1,
            });

            //navigate to task page
            sessionStorage.setItem("uid", signInResult.user.uid);
            sessionStorage.setItem("userName", newUser.userName);
            navigate("/task/" + newUser.userName, {
              state: { uid: signInResult.user.uid, userName },
            });
          } else {
            setAlert({
              show: true,
              alert: storeUserInDatabaseResult.error,
              type: 0,
            });
          }
        } else {
          setAlert({
            show: true,
            alert: signInResult.error,
            type: 0,
          });
        }
      } else {
        setAlert({
          show: true,
          alert: checkUserNameAlreadyExistsResult.error,
          type: 0,
        });
      }
    }
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: 16,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div className="form" style={{ width: "50%", gap: 16 }}>
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: 8,
            alignItems: "center",
          }}
        >
          <img src={SileceIcon} alt="silence icon" className="silence-icon" />
          <h1 className="main-title">Sign up to Silence</h1>
        </div>
        <div style={{ display: alert.show ? "block" : "none" }}>
          <Alert type={alert.type} alert={alert.alert} />
        </div>
        <div className="input-field">
          <label htmlFor="user-name">Your name</label>
          <input
            type="text"
            required
            className="input"
            placeholder="Eg:- John stiven"
            name="user-name"
            onChange={(e) => {
              e.preventDefault();
              setName(e.target.value);
            }}
          />
          {/* <p className="placeholder">Eg:- John stiven</p> */}
        </div>
        <div className="input-field">
          <label htmlFor="user-name">User name</label>
          <input
            type="text"
            required
            className="input"
            name="user-name"
            placeholder="Eg:- john_stiven_123"
            onChange={(e) => {
              e.preventDefault();
              setUserName(e.target.value);
            }}
          />
        </div>
        <div className="input-field">
          <label htmlFor="headline">Headeline</label>
          <textarea
            type="text"
            required
            className="input"
            placeholder="Eg:- web developer | graphic designer | software engineer"
            // style={{ height: 100 }}
            name="headline"
            cols={2}
            onChange={(e) => {
              e.preventDefault();
              setHeadline(e.target.value);
            }}
          />
        </div>
        <div className="input-field">
          <label htmlFor="bithday">Birthday</label>
          <input
            type="date"
            required
            className="input"
            name="birthday"
            onChange={(e) => {
              e.preventDefault();
              setBirthday(e.target.value);
            }}
          />
        </div>
        <button
          type="submit"
          className="text-button button"
          onClick={submitButtonClicked}
        >
          Signup
        </button>
        <p>
          Already have an account?
          <Link className="link" to={"/"}>
            {" "}
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default SignUp;
