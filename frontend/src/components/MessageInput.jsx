import { useRef } from "react";
import { messageStore } from "../lib/messageStore";
import { useForm } from "react-hook-form";
import { ImageIcon, SendIcon, XIcon } from "lucide-react";
import toast from "react-hot-toast";

function MessageInput() {
  const { sendMessages, clearImagePreview, setImagePreview, imagePreview } =
    messageStore();

  const { register, handleSubmit, reset, watch } = useForm({
    defaultValues: { text: "" },
  });

  const message = watch("text");

  console.log(message);

  const fileInputRef = useRef(null);

  const handleSendMessage = (data) => {
    if (!data.text.trim() && !imagePreview) return;

    sendMessages({
      text: data.text,
      image: imagePreview,
    });

    reset();

    setImagePreview(null);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image");
      return;
    }
    const reader = new FileReader();

    reader.onloadend = () => {
      setImagePreview(reader.result);
    };

    reader.readAsDataURL(file);
  };

  return (
    <div className="p-4 border-t border-slate-700/50">
      {imagePreview && (
        <div className="max-w-3xl flex items-center mx-auto mb-3">
          <div className="relative">
            <img
              src={imagePreview}
              alt="preview"
              className="w-20 h-20 object-cover rounded-lg border border-slate-700"
            />
            <button
              type="button"
              onClick={() => {
                clearImagePreview();

                if (fileInputRef.current) {
                  fileInputRef.current.value = "";
                }
              }}
              className="absolute -top-2 -right-2 h-6 w-6 flex justify-center 
                items-center bg-slate-800 hover:bg-slate-700 text-slate-200"
            >
              <XIcon className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
      <form
        onSubmit={handleSubmit(handleSendMessage)}
        className="max-w-3xl mx-auto flex gap-4"
      >
        <input
          {...register("text")}
          type="text"
          placeholder="Type your message..."
          className="flex-1 bg-slate-800/50 border text-slate-200 border-slate-700 rounded-lg py-2 px-4"
        />

        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden text-white"
        />

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className={`rounded-lg px-4 bg-slate-800/50 transition-colors ${
            imagePreview
              ? "text-cyan-500"
              : "text-slate-400 hover:text-slate-200"
          }`}
        >
          <ImageIcon className="w-5 h-5" />
        </button>

        <button
          type="submit"
          disabled={!message.trim() && !imagePreview}
          className="bg-linear-to-r from-cyan-500 to-cyan-600 text-white rounded-lg px-4 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <SendIcon className="w-5 h-5" />
        </button>
      </form>
    </div>
  );
}

export default MessageInput;
