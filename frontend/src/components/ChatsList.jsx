import { useEffect } from "react";
import { messageStore } from "../lib/messageStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoFoundChats from "./NoFoundChats";

function ChatsList() {
  const { getChatPartner, isUserLoading, chats, setSelectedUser } =
    messageStore();

  useEffect(() => {
    getChatPartner();
  }, [getChatPartner]);

  if (isUserLoading) return <UsersLoadingSkeleton />;
  if (chats.length === 0) return <NoFoundChats />;
  console.log(chats);
  return (
    <div>
      {chats.map((chat) => (
        <div
          key={chat._id}
          onClick={() => setSelectedUser(chat)}
          className="bg-cyan-500/10 hover:bg-cyan-500/20 p-4 rounded-lg cursor-pointer transition-colors mb-2"
        >
          <div className="flex items-center gap-3">
            <div className={`avatar online`}>
              <div className="size-12 rounded-full">
                <img src={chat.profilePic || "/avatar.png"} alt={chat.name} />
              </div>
            </div>
            <h4 className="text-slate-200 font-medium truncate">{chat.name}</h4>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ChatsList;
