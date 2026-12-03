import NavBar from "../components/NavBar";
import PersonIcon from "../assets/person.svg";
import { useEffect, useState } from "react";
import Alert from "../components/Alert";
import { addUser, getUserDataFromUid } from "../services/firestore/user";

const Profile = () => {
  const [name, setName] = useState("");
  const [userName, setUserName] = useState("");
  const [headline, setHeadline] = useState("");
  const [birthday, setBirthday] = useState("");
  const [alert, setAlert] = useState({
    alert: "",
    type: 0,
    show: false,
  });

  useEffect(() => {
    const loadUserData = async () => {
      const user = await getUserDataFromUid(sessionStorage.getItem("uid"));
      if (!user.status || !user.user) {
        setAlert({
          show: true,
          type: 0,
          alert: user.error || "Unable to load profile.",
        });
        return;
      }

      setName(user.user.name);
      setUserName(user.user.userName);
      setHeadline(user.user.headline);
      setBirthday(user.user.birthday);
    };

    loadUserData();
  }, []);

  const updateProfile = async () => {
    setAlert({ show: true, alert: "Loading...", type: 0 });

    const newUpdate = {
      name,
      userName,
      headline,
      birthday,
      uid: sessionStorage.getItem("uid"),
    };

    const result = await addUser(newUpdate);

    if (!result.status) {
      setAlert({
        show: true,
        type: 0,
        alert: result.error,
      });
    }else{
      setAlert({})
    }
  };

  return (
    <div className="container">
      <NavBar active={4} />
      {/* middle panel  */}
      <section
        className="section"
        style={{
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* person icon  */}
        <div
          className="border-icon"
          style={{
            width: 100,
            height: 100,
            border: "var(--border)",
            borderRadius: 100,
          }}
        >
          <img src={PersonIcon} alt="profile picture" style={{ width: 50 }} />
        </div>
        {/* profile text contents  */}
        <div
          style={{
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            gap: 4,
          }}
        >
          <h1 className="section-title">{name}</h1>
          <h1 style={{ opacity: 0.5 }}>{userName}</h1>
          <p style={{ opacity: 0.5, maxWidth: 300 }}>{headline}</p>
        </div>
      </section>
      {/* right panel  */}
      <section className="section">
        {/* top section  */}
        <div style={{ padding: 10, borderBottom: "var(--border)" }}>
          <h1 className="section-title">Edit profile informations</h1>
        </div>
        {/* form  */}
        <div className="form">
          <div style={{ display: alert.show ? "block" : "none" }}>
            <Alert type={alert.type} alert={alert.alert} />
          </div>
          {/* your name  */}
          {/* <div className="input-field">
            <label htmlFor="name">Your name</label>
            <input
              type="text"
              name="name"
              className="input"
              required
              placeholder="Eg:- John stiven"
              value={name}
              onChange={(e) => {
                e.preventDefault();
                setName(e.target.value);
              }}
            />
          </div> */}
          {/* user name  */}
          <div className="input-field">
            <label htmlFor="user-name">User name</label>
            <input
              type="text"
              name="user-name"
              className="input"
              required
              value={userName}
              placeholder="Eg:- john_stiven_123"
              onChange={(e) => {
                e.preventDefault();
                setUserName(e.target.value);
              }}
            />
          </div>
          {/* headline  */}
          <div className="input-field">
            <label htmlFor="headline">Headline</label>
            <textarea
              cols={2}
              value={headline}
              type="text"
              name="headline"
              required
              className="input"
              placeholder="Eg:- web developer | graphic designer | software engineer"
              onChange={(e) => {
                e.preventDefault();
                setHeadline(e.target.value);
              }}
            />
          </div>
          {/* birthday  */}
          <div className="input-field">
            <label htmlFor="birthday">Birthday</label>
            <input
              type="date"
              name="birthday"
              className="input"
              value={birthday}
              required
              onChange={(e) => {
                e.preventDefault();
                setBirthday(e.target.value);
              }}
            />
          </div>
          <button
            type="submit"
            className="text-button button"
            onClick={updateProfile}
          >
            Save changes
          </button>
          <button
            className="text-button button"
            style={{ backgroundColor: "var(--red-color)" }}
          >
            Logout
          </button>
        </div>
      </section>
    </div>
  );
};

export default Profile;
