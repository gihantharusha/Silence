import { use, useState } from "react";
import GoogleIcon from "../assets/google.svg";
import SilenceIcon from "../assets/icon.ico";
import { Link, useNavigate } from "react-router-dom";
import Alert from "../components/Alert";
import { googleSignIn } from "../services/auth/googleAuth";
import {
  checkUserExistFromUid,
  getUserDataFromUid,
} from "../services/firestore/user";

const Login = () => {
  const navigate = useNavigate();
  const [alert, setAlert] = useState({
    alert: "",
    type: 0,
    show: false,
  });


  const onLogin = async () => {
    //google sign in
    const googleSignInResult = await googleSignIn();

    if (googleSignInResult.status) {
      const uid = googleSignInResult.user.uid;

      const userIsExistsResult = await checkUserExistFromUid(uid);

      if (userIsExistsResult.status) {
        const user = await getUserDataFromUid(uid);
        sessionStorage.setItem("uid", uid)
        sessionStorage.setItem("userName", user.user.userName)
        navigate("/task/" + user.user.userName);
      } else {
        setAlert({
          show: true,
          alert: userIsExistsResult.error,
          type: 0,
        });
      }
    } else {
      setAlert({
        show: true,
        type: 0,
        alert: googleSignInResult.error,
      });
    }
  };

  return (
    <div
      style={{
        width: "100%",
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <div
        style={{
          width: "30%",
          height: "50vh",
        }}
        className="form"
      >
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 8,
            }}
          >
            <img
              src={SilenceIcon}
              alt="silence icon"
              className="silence-icon"
            />
            <h1 className="main-title">Sign in to Silence</h1>
          </div>
          {/* <p style={{opacity: 0.5}} >"Growth your self in the silence"</p> */}
        </div>
        <div style={{ display: alert.show ? "block" : "none" }}>
          <Alert type={alert.type} alert={alert.alert} />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
          }}
        >
          <div className="text-icon-button button" onClick={onLogin}>
            <img src={GoogleIcon} alt="google icon" />
            <p>Sign in with google</p>
          </div>
          <p>
            New to Silence? {"  "}
            <Link className="link" to={"/signup"}>
              Sign up
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
