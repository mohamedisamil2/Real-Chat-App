import { useEffect } from "react";
import { messageStore } from "../lib/messageStore";
import UsersLoadingSkeleton from "./UsersLoadingSkeleton";
import { authUser } from "../lib/userStore";

function ContactsList() {
  const { getAllContact, setSelectedUser, allContacts, isUserLoading } =
    messageStore();

  const { onlineUsers } = authUser();

  useEffect(() => {
    getAllContact();
  }, [getAllContact]);

  if (isUserLoading) return <UsersLoadingSkeleton />;

  // console.log("onlineUsers", onlineUsers);
  return (
    <>
      {allContacts.map((all) => (
        <div
          key={all._id}
          onClick={() => setSelectedUser(all)}
          className="bg-cyan-500/10 hover:bg-cyan-500/20 p-4 rounded-lg cursor-pointer transition-colors"
        >
          <div className="flex items-center gap-3">
            {/* todo: make it work with socket.io */}
            <div
              className={`avatar ${onlineUsers.includes(all._id) ? "online" : "offline"}`}
            >
              <div className="size-12 rounded-full">
                <img src={all.profilePic || "/avatar.png"} alt={all.name} />
              </div>
            </div>
            <h4 className="text-slate-200 font-medium truncate">{all.name}</h4>
          </div>
        </div>
      ))}
    </>
  );
}

export default ContactsList;
