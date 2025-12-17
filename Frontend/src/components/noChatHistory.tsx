import { MessageCircleIcon } from "lucide-react";
import { useChatStore } from "../store/useChatStore";

const NoChatHistoryPlaceholder = () => {
    const {selectedUser,sendMessage}=useChatStore()

  return (
    <div className="flex flex-col items-center justify-center h-full text-center p-6">
      <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-cyan-400/10 rounded-full flex items-center justify-center mb-5">
        <MessageCircleIcon className="size-8 text-cyan-400" />
      </div>
      <h3 className={`text-slate-800 text-lg font-medium  mb-3`}>
        Start your conversation with {selectedUser?.username}
      </h3>
      <div className="flex flex-col space-y-3 max-w-md mb-5">
        <p className={`text-slate-500 text-sm`}>
          This is the beginning of your conversation. Send a message to start chatting!
        </p>
        <div className="h-px w-32 bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent mx-auto"></div>
      </div>
      <div className="flex flex-wrap gap-2 justify-center">
        <button onClick={(e)=>{
          const text=(e.currentTarget as HTMLButtonElement).innerText
          sendMessage(text); 
        }} className={`hover:bg-cyan-500/40 bg-cyan-500/10 text-cyan-800 px-4 py-2 text-xs font-medium   rounded-full  transition-colors`}>
          👋 Say Hello
        </button>
        <button onClick={(e)=>{
          const text=(e.currentTarget as HTMLButtonElement).innerText
          sendMessage(text); 
        }}  className={`hover:bg-cyan-500/40 bg-cyan-500/10 text-cyan-800 px-4 py-2 text-xs font-medium   rounded-full  transition-colors`}>
          🤝 How are you?
        </button>
        <button onClick={(e)=>{
          const text=(e.currentTarget as HTMLButtonElement).innerText
          sendMessage(text); 
        }}  className={`hover:bg-cyan-500/40 bg-cyan-500/10 text-cyan-800 px-4 py-2 text-xs font-medium   rounded-full  transition-colors`}>
          📅 Meet up soon?
        </button>
      </div>
    </div>
  );
};

export default NoChatHistoryPlaceholder;