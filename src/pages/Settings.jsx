import React, { useState } from "react";
import { HiOutlineCamera, HiOutlineUserCircle } from "react-icons/hi2";
const Settings = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profile, setProfile] = useState({
    fullName: "Jane D.",
    email: "jane@gmail.com",
    storeName: "Ubreakfix Store",
    storeAddress: "123 Main Street, New York, NY 10001",
  });
  return (
    <div className="h-full flex flex-col text-white space-y-8">
      <div className="flex gap-10 border-b border-white/5 text-sm font-medium">
        <button className="pb-4 border-b-2 border-blue-500 text-white">
          Profile
        </button>
        <button className="pb-4 text-slate-500 hover:text-slate-300 transition-colors">
          Password Settings
        </button>
      </div>

      <div className="flex-1 max-w-4xl space-y-10">
        <div className="space-y-4">
          <p className="text-sm font-medium text-slate-400">Profile Image</p>
          <div className="relative w-24 h-24 group">
            <div className="w-20">
              <img
                className="rounded-full"
                alt="Tailwind CSS Navbar component"
                src="https://img.daisyui.com/images/stock/photo-1534528741775-53994a69daeb.webp"
              />
            </div>
            {isEditing && (
              <div className=" flex items-center justify-center cursor-pointer group-hover:bg-black/60 transition-all"></div>
            )}
            {!isEditing && (
              <button
                onClick={() => setIsEditing(true)}
                className="absolute -right-15 -translate-y-1/2 bg-[#0F172B] border border-white/20 px-4 py-1.5 rounded-full text-[10px] font-bold hover:bg-white/5 transition-all shadow-lg whitespace-nowrap"
              >
                Edit Profile
              </button>
            )}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
          <InfoField
            label="Full Name:"
            value={profile.fullName}
            isEditing={isEditing}
            onChange={(val) => setProfile({ ...profile, fullName: val })}
          />
          <InfoField
            label="Email:"
            value={profile.email}
            isEditing={isEditing}
            onChange={(val) => setProfile({ ...profile, email: val })}
          />
          <InfoField
            label="Store Name:"
            value={profile.storeName}
            isEditing={isEditing}
            onChange={(val) => setProfile({ ...profile, storeName: val })}
          />
          <InfoField
            label="Store Address:"
            value={profile.storeAddress}
            isEditing={isEditing}
            onChange={(val) => setProfile({ ...profile, storeAddress: val })}
          />
        </div>
        {isEditing && (
          <div className="pt-6 flex justify-center">
            <button
              onClick={() => setIsEditing(false)}
              className="w-full max-w-2xs bg-emerald-500 hover:bg-emerald-400 text-white font-bold py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.2)]"
            >
              Save
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
const InfoField = ({ label, value, isEditing, onChange }) => {
  return (
    <div className="space-y-3">
      <p className="text-sm font-bold text-slate-300">{label}</p>
      {isEditing ? (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full bg-[#0F172B]/60 border border-white/10 rounded-xl px-5 py-4 text-sm text-slate-300 focus:border-blue-500/50 outline-none transition-all"
        />
      ) : (
        <p className="text-sm text-slate-400 font-medium pl-1">{value}</p>
      )}
      {!isEditing && <div className="h-px bg-white/5 w-full" />}
    </div>
  );
};
export default Settings;
