import { useRef } from "react";
import { authUser } from "../lib/userStore";
import { LogOutIcon } from "lucide-react";

function ProfileHeader() {
  const { updateProfile, logOut, auth } = authUser();

  const fileInputRef = useRef(null);

  const handleChangeImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      await updateProfile({
        profilePic: reader.result,
      });
    };
  };

  return (
    <div className="p-6 border-b border-slate-700/50">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {/* Avatar */}
          <div className="avatar avatar-online">
            <button className="size-14 rounded-full overflow-hidden relative group">
              <img
                src={auth.profilePic || "/avatar.png"}
                alt="User image"
                className="size-full object-cover"
                onClick={() => fileInputRef.current.click()}
              />
            </button>
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleChangeImage}
              className="hidden"
              accept="image/*"
            />
          </div>
          <div>
            <h1 className="text-slate-200 font-medium text-base max-w-45 truncate">
              {auth.name}
            </h1>
            <p className="text-slate-400 text-xs">Online</p>
          </div>
        </div>
        {/* button */}
        <div>
          <button
            className="text-slate-400 hover:text-slate-300 transition-colors"
            onClick={logOut}
          >
            <LogOutIcon className="size-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProfileHeader;
