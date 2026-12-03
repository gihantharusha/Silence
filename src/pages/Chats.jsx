import NavBar from "../components/NavBar";
import SearchIcon from "../assets/search.svg";
import CloseIcon from "../assets/close.svg";
import PersonIcon from "../assets/person.svg";
import SendIcon from "../assets/send.svg";
import FriendCard from "../components/FriendCard";
import ChatBubble from "../components/ChatBubble";
import AlertPlate from "../components/AlertPlate";
import { getTimeAndDate } from "../utils/getTimeAndDate";
import { useEffect, useRef, useState } from "react";
import { serverTimestamp } from "firebase/firestore";
import {
  addFriend,
  checkMeAlreadyExistsAsAFriend,
  listenFriends,
  searchFriends,
} from "../services/firestore/friend";
import {
  checkIsChatAlreadyStarted,
  listenMessages,
  sendMessage,
} from "../services/firestore/chat";
import { getUserDataFromUid } from "../services/firestore/user";

const Chats = () => {
  const [showSearchSection, setShowSearchSection] = useState(false);
  const [message, setMessage] = useState("");
  const [friends, setFriends] = useState([]);
  const [selectedFriend, setSelectedFriend] = useState({});
  const [chatMessages, setChatMessages] = useState([]);
  const chatScrollRef = useRef(null);

  const uid = sessionStorage.getItem("uid");

  useEffect(() => {
    const unsub = listenFriends(uid, (data) => {
      setFriends(data);
    });

    return () => {
      if (typeof unsub === "function") {
        unsub();
      }
    };
  }, []);

  useEffect(() => {
    if (!uid || !selectedFriend.fUID) {
      setChatMessages([]);
      return;
    }

    const unsub = listenMessages(uid, selectedFriend.fUID, setChatMessages);
    return () => {
      if (typeof unsub === "function") {
        unsub();
      }
    };
  }, [uid, selectedFriend]);

  useEffect(() => {
    chatScrollRef.current?.scrollTo({
      top: chatScrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [chatMessages]);

  const sendMessageFun = async () => {
    const trimmedMessage = message.trim();
    if (!trimmedMessage || !uid || !selectedFriend.fUID) {
      return;
    }

    const isStartedChat = await checkIsChatAlreadyStarted(selectedFriend.fUID, uid);

    if (!isStartedChat.status) {
      const isFriendExists = await checkMeAlreadyExistsAsAFriend(
        uid,
        selectedFriend.fUID,
      );

      if (!isFriendExists.status) {
        const myData = await getUserDataFromUid(uid);

        if (myData.status) {
          await addFriend({
            uid: selectedFriend.fUID,
            fUserName: sessionStorage.getItem("userName"),
            fHeadline: myData.user.headline,
            fUID: uid,
          });
        }
      }
    }

    const { time, date } = getTimeAndDate();
    const chatMessage = {
      message: trimmedMessage,
      senderUID: uid,
      reciverUID: selectedFriend.fUID,
      time,
      date,
      stamp: serverTimestamp(),
    };

    const sendResult = await sendMessage(chatMessage);
    if (sendResult.status) {
      setMessage("");
    }
  };

  return (
    <div className="container">
      <NavBar active={3} />
      {/* serch section  */}
      <div style={{ display: showSearchSection ? "block" : "none" }}>
        <AlertPlate
          compoent={
            <SearchSection onClose={() => setShowSearchSection(false)} />
          }
        />
      </div>
      {/* middle section  */}
      <section className="section">
        {/* top section  */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "var(--border)",
          }}
        >
          <h1 className="section-title">Chats</h1>
          {/* search icon  */}
          <div
            className="icon-button button"
            onClick={() => setShowSearchSection(true)}
          >
            <img src={SearchIcon} alt="search" />
          </div>
        </div>
        {/* friends list  */}
        <ul>
          {friends.map((friend) => (
            <li
              key={friend.id}
              onClick={() => {
                setSelectedFriend(friend);
              }}
            >
              <FriendCard
                userName={friend.fUserName}
                headline={friend.fHeadline}
                showAddFriendButton={false}
              />
            </li>
          ))}
        </ul>
      </section>

      {Object.keys(selectedFriend).length === 0 ? (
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
            Select a friend
          </h1>
        </div>
      ) : (
        /* right panel  */
        <section
          className="section"
          style={{ padding: 0, overflowY: "hidden" }}
        >
          {/* top section  */}
          <div
            style={{
              display: "flex",
              gap: 16,
              alignItems: "center",
              borderBottom: "var(--border)",
              padding: 10,
              height: 80,
            }}
          >
            {/* person icon  */}
            <div
              className="border-icon"
              style={{
                border: "var(--border)",
                padding: 10,
                borderRadius: 100,
              }}
            >
              <img src={PersonIcon} alt="profile" />
            </div>
            <h1 className="section-title">{selectedFriend.fUserName}</h1>
          </div>
          {/* chat section  */}
          <div
            ref={chatScrollRef}
            style={{ overflowY: "scroll", padding: 10, height: "100%" }}
          >
            <ul style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {chatMessages.map((chatMessage) => (
                <li
                  key={chatMessage.id}
                  style={{ justifyContent: "start", display: "flex", width: "100%" }}
                >
                  <ChatBubble
                    message={chatMessage.message}
                    time={chatMessage.time}
                    date={chatMessage.date}
                    isMine={chatMessage.senderUID === uid}
                  />
                </li>
              ))}
            </ul>
          </div>
          {/* message send section  */}
          <div
            style={{
              height: 80,
              backgroundColor: "var(--background-color)",
              zIndex: 0,
              borderTop: "var(--border)",
              display: "flex",
              gap: 8,
              padding: 10,
              bottom: 0,
              // position: "fixed",
              // width: "40%",
            }}
          >
            <input
              type="text"
              className="input"
              placeholder="Type your message"
              value={message}
              onChange={(e) => {
                e.preventDefault();
                setMessage(e.target.value);
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  sendMessageFun();
                }
              }}
            />
            {/* send icon  */}
            <div className="icon-button button" onClick={sendMessageFun}>
              <img src={SendIcon} alt="send" />
            </div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Chats;

const SearchSection = ({ onClose }) => {
  const [search, setSearch] = useState("");
  const [friends, setFriends] = useState([]);

  const searchFun = async () => {
    const result = await searchFriends(search);
    setFriends(result);
  };

  const addFriendFun = async (friendUID, userName, headline) => {
    const friend = {
      uid: sessionStorage.getItem("uid"),
      fUserName: userName,
      fHeadline: headline,
      fUID: friendUID,
    };

    const result = await addFriend(friend);

    if (result.status) {
      setSearch("");
      setFriends([]);
      onClose();
    } else {
    }
  };

  return (
    <div
      style={{
        height: 600,
        width: 500,
        backgroundColor: "var(--form-background-color)",
        padding: 16,
        borderRadius: 10,
        display: "flex",
        flexDirection: "column",
        gap: 16,
      }}
    >
      {/* top section  */}
      <div
        style={{
          width: "100%",
          display: "flex",
          gap: 8,
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: "var(--border)",
        }}
      >
        <h1 className="section-title">Search Friends</h1>
        <div
          className="icon-button button"
          onClick={() => {
            setSearch("");
            setFriends([]);
            onClose();
          }}
        >
          <img src={CloseIcon} alt="close" />
        </div>
      </div>

      {/* search section  */}
      <div
        style={{ width: "100%", display: "flex", gap: 8, alignItems: "center" }}
      >
        <input
          type="text"
          className="input"
          placeholder="Search the friends"
          value={search}
          onChange={async (e) => {
            e.preventDefault();
            setSearch(e.target.value);
            // await searchFun();
          }}
        />
        <div className="icon-button button" onClick={searchFun}>
          <img src={SearchIcon} alt="search" />
        </div>
      </div>
      {/* search results  */}
      <div style={{ height: "80%", overflowY: "scroll" }}>
        <ul>
          {friends.map((friend) => (
            <li key={friend.id}>
              <FriendCard
                userName={friend.userName}
                headline={friend.headline}
                showAddFriendButton={
                  friend.userName === sessionStorage.getItem("userName")
                    ? false
                    : true
                }
                addFriendFun={() =>
                  addFriendFun(
                    friend.uid,
                    friend.userName,
                    friend.headline,
                  )
                }
              />
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
