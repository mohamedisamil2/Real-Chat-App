import { messageStore } from "../lib/messageStore";

function ActiveTabSwitch() {
  const { activeTab, setActiveTab } = messageStore();

  return (
    <div className="tabs tabs-box bg-transparent p-2 m-2 flex justify-between">
      <button
        onClick={() => setActiveTab("chats")}
        className={`tab ${activeTab === "chats" ? "bg-cyan-500/20 text-cyan-400 px-8 transition-all" : "text-slate-400 transition-all"}`}
      >
        Chats
      </button>
      <button
        onClick={() => setActiveTab("contacts")}
        className={`tab ${activeTab === "contacts" ? "bg-cyan-500/20 text-cyan-400 px-8 transition-all" : "text-slate-400 transition-all"}`}
      >
        Contacts
      </button>
    </div>
  );
}

export default ActiveTabSwitch;
