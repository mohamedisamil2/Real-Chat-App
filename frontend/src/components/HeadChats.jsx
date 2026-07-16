import { XIcon } from "lucide-react";
import { messageStore } from "../lib/messageStore";
import { authUser } from "../lib/userStore";

function HeadChats() {
  const { selectedUser, setSelectedUser } = messageStore();
  const { onlineUsers } = authUser();

  const isOnline = onlineUsers.includes(selectedUser._id);

  return (
    <div className="flex justify-between items-center flex-1 px-6 bg-slate-800/50 border-b border-slate-700/50 max-h-22">
      <div className="flex items-center space-x-3">
        <div className={`avatar ${isOnline ? "online" : "offline"}`}>
          <div className="size-12 rounded-full">
            <img
              src={selectedUser.profilePic || "/avatar.png"}
              alt={selectedUser.name}
            />
          </div>
        </div>
        <div>
          <h4 className="text-slate-200 font-medium truncate">
            {selectedUser.name}
          </h4>
          <p className="text-slate-400 text-sm">
            {isOnline ? "Online" : "Offline"}
          </p>
        </div>
      </div>
      <button onClick={() => setSelectedUser(null)}>
        <XIcon className="w-5 h-5 text-slate-400 hover:text-slate-300 cursor-pointer transition-colors" />
      </button>
    </div>
  );
}

export default HeadChats;
