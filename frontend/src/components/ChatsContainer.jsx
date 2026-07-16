import { useEffect } from "react";
import { messageStore } from "../lib/messageStore";
import { authUser } from "../lib/userStore";
import HeadChats from "./HeadChats";
import NoChatsHistory from "./NoChatsHistory";
import MessageInput from "./MessageInput";
import { useRef } from "react";

function ChatsContainer() {
  const {
    getMessagesById,
    messages,
    selectedUser,
    subscribeToMessage,
    UnsubscribeFromMessage,
  } = messageStore();
  const { auth } = authUser();

  const messageEndRef = useRef(null);

  useEffect(() => {
    getMessagesById(selectedUser._id);
    subscribeToMessage();

    // clean up
    return () => UnsubscribeFromMessage();
  }, [
    getMessagesById,
    selectedUser,
    subscribeToMessage,
    UnsubscribeFromMessage,
  ]);

  // to scroll smooth
  useEffect(() => {
    if (messageEndRef.current) {
      messageEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages]);

  return (
    <>
      <HeadChats />
      <div className="flex-1 overflow-y-auto px-6 py-8">
        {messages.length > 0 ? (
          <div className="max-w-3xl mx-auto space-y-4">
            {messages.map((msg) => (
              <div
                key={msg._id}
                className={`chat ${msg.senderId === auth._id ? "chat-end" : "chat-start"}`}
              >
                <div
                  className={`chat-bubble relative ${msg.senderId === auth._id ? "bg-cyan-400/60 text-white" : "bg-cyan-500/30 text-white"}`}
                >
                  {msg.image && (
                    <img
                      src={msg.image}
                      alt="shared"
                      className="rounded-lg h-48 object-cover"
                    />
                  )}
                  {msg.text && <p className="mt-2"> {msg.text}</p>}
                  <p className="text-xs ">
                    {new Date(msg.createdAt).toLocaleTimeString(undefined, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </div>
            ))}
            {/* scroll smooth */}
            <div ref={messageEndRef} />
          </div>
        ) : (
          <NoChatsHistory name={selectedUser.name} />
        )}
      </div>
      {/* input field */}
      <MessageInput />
    </>
  );
}

export default ChatsContainer;
