import { useEffect } from "react";
import { messageStore } from "../lib/messageStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import NoFoundChats from "./NoFoundChats";
import { authUser } from "../lib/userStore";

function ChatsList() {
  const { getChatPartner, isUserLoading, chats, setSelectedUser } =
    messageStore();

  const { onlineUsers } = authUser();

  useEffect(() => {
    getChatPartner();
  }, [getChatPartner]);

  if (isUserLoading) return <UsersLoadingSkeleton />;
  if (chats.length === 0) return <NoFoundChats />;
  // console.log("onlineusers:", onlineUsers);
  return (
    <div>
      {chats.map((chat) => {
        const isOnline = onlineUsers.includes(chat._id);

        return (
          <div
            key={chat._id}
            onClick={() => setSelectedUser(chat)}
            className="bg-cyan-500/10 hover:bg-cyan-500/20 p-4 rounded-lg cursor-pointer transition-colors mb-2"
          >
            <div className="flex items-center gap-3">
              <div className={`avatar relative after:content-[''] after:w-3  after:h-3 after:top-0 ${isOnline ? 'after:bg-green-600' : 'after:bg-gray-600'}  after:rounded-full after:absolute after::text-red-500 ${isOnline ? "online" : "offline"}`}>
                <div className="size-12 rounded-full">
                  <img src={chat.profilePic || "/avatar.png"} alt={chat.name} />
                </div>
              </div>
              <h4 className="text-slate-200 font-medium truncate">
                {chat.name}
              </h4>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default ChatsList;
