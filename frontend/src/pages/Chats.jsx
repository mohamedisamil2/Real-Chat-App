// import { authUser } from "../lib/userStore";

import ActiveTabSwitch from "../components/ActiveTabSwitch";
import BorderAnimated from "../components/BorderAnimated";
import ChatsContainer from "../components/ChatsContainer";
import ChatsList from "../components/ChatsList";
import ContactsList from "../components/ContactsList";
import NoConversation from "../components/NoConversation";
import ProfileHeader from "../components/ProfileHeader";
import { messageStore } from "../lib/messageStore";

function Chats() {
  const { activeTab, selectedUser } = messageStore();

  return (
    <div className="relative w-full max-w-6xl h-200">
      <BorderAnimated>
        {/* left side */}
        <div className="w-80 flex flex-col bg-slate-600/50 backdrop-blur-sm">
          {/* Profile */}
          <ProfileHeader />
          {/* Tab Switch */}
          <ActiveTabSwitch />
          <div className="flex-1 p-4 space-y-2 overflow-y-auto">
            {activeTab === "chats" ? <ChatsList /> : <ContactsList />}
          </div>
        </div>

        {/* right side */}
        <div className="flex-1 flex flex-col bg-slate-900/50 backdrop-blur-sm h-full">
          {selectedUser ? <ChatsContainer /> : <NoConversation />}
        </div>
      </BorderAnimated>
    </div>
  );
}

export default Chats;
