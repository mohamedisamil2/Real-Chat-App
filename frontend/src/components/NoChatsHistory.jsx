import { MessageCircleIcon } from "lucide-react";

function NoChatsHistory({ name }) {
  return (
    <div className="flex flex-col items-center justify-center py-10 h-full text-center space-y-4">
      <div className="w-16 h-16 bg-cyan-500/10 flex justify-center items-center rounded-full">
        <MessageCircleIcon className="size-8 text-cyan-400" />
      </div>
      <h3 className="text-slate-200 font-medium mb-1 ">
        Start Your Conversation with {name}
      </h3>
      <div className="flex flex-col space-y-3 mb-5 max-w-md">
        <p className="text-slate-400 text-sm">
          Start a new chat by selecting a contact from the sidebar
        </p>
        <div className="h-px w-32 bg-linear-to-r from-transparent via-cyan-400/50 to-transparent mx-auto"></div>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        <button
          className="px-4 py-2 text-sm text-cyan-400
          bg-cyan-500/10 hover:bg-cyan-500/30 transition-colors rounded-full "
        >
          👋 Say hello
        </button>
        <button
          className="px-4 py-2 text-sm text-cyan-400
          bg-cyan-500/10 hover:bg-cyan-500/30 transition-colors rounded-full "
        >
          🤝how are you?
        </button>
        <button
          className="px-4 py-2 text-sm text-cyan-400
          bg-cyan-500/10 hover:bg-cyan-500/30 transition-colors rounded-full "
        >
          🧑‍🤝‍🧑 Meet up Soon
        </button>
      </div>
    </div>
  );
}

export default NoChatsHistory;
