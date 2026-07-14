import { messageStore } from "../lib/messageStore";
import { MessageCircleIcon } from "lucide-react";

function NoConversation() {
  const { setActiveTab } = messageStore();

  return (
    <div className="flex flex-col items-center justify-center py-10 h-full text-center space-y-4">
      <div className="w-16 h-16 bg-cyan-500/10 flex justify-center items-center rounded-full">
        <MessageCircleIcon className="w-10 h-10" />
      </div>
      <div>
        <h4 className="text-slate-200 font-medium mb-1 ">
          Selected a Conversation
        </h4>
        <p className="text-slate-400 text-sm px-6">
          Start a new chat by selecting a contact from the sidebar
        </p>
      </div>
      <button
        className="px-4 py-2 text-sm text-cyan-400 bg-cyan-500/10 hover:bg-cyan-500/30 transition-colors rounded-lg "
        onClick={() => setActiveTab("contacts")}
      >
        find Contacts
      </button>
    </div>
  );
}

export default NoConversation;
