import React from "react";
import "./Input.css";

const Input = ({ message, setMessage, sendMessage }) => {
  return (
    <form
      action=""
      className="form"
    >
      <input
        className="input"
        type="text"
        value={message}
        onKeyDown={(event) =>
          event.key === "Enter" ? sendMessage(event) : null
        }
        onChange={(event) => setMessage(event.target.value)}
      />
      <button
        className="sendButton"
        onClick={(event) => sendMessage(event)}
      >
        Send
      </button>
    </form>
  );
};

export default Input;
