import { useState } from "react";
import { User, Mail, Image, Lock, KeyRound, Eye, EyeOff } from "lucide-react";

export default function AccountSettingsCard({
  user,
  onProfileChange,
  onPasswordChange,
}) {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false,
  });

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    onPasswordChange(passwordForm);
  };

  const inputClass =
    "w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all duration-200";

  const passwordFields = [
    { name: "currentPassword", label: "Current Password", keyName: "current" },
    { name: "newPassword", label: "New Password", keyName: "new" },
    { name: "confirmPassword", label: "Confirm Password", keyName: "confirm" },
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
      <div className="flex items-center gap-2 mb-6">
        <div className="p-2 rounded-lg bg-purple-100 text-purple-600">
          <User size={20} strokeWidth={2} />
        </div>
        <h2 className="text-lg font-semibold text-slate-900">My Account</h2>
      </div>

      {/* Profile Picture */}
      <div className="flex items-start gap-5 mb-8">
        <img
          src={user.profile_image_url || "https://placehold.co/120x120?text=User"}
          alt="Profile"
          className="w-24 h-24 rounded-full object-cover border border-slate-200 bg-slate-100"
        />
        <div className="flex-1">
          <label className="text-xs font-medium text-slate-500 flex items-center gap-1.5 mb-1">
            <Image size={14} className="text-slate-400" strokeWidth={2} />
            Profile Image URL
          </label>
          <input
            type="text"
            name="profile_image_url"
            value={user.profile_image_url || ""}
            onChange={onProfileChange}
            placeholder="Profile Image URL"
            className={inputClass}
          />
          <p className="text-xs text-slate-400 mt-2">Upload support can be added later.</p>
        </div>
      </div>

      {/* Profile Information */}
      <div className="grid md:grid-cols-2 gap-4 mb-8">
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <User size={14} className="text-slate-400" strokeWidth={2} />
            Full Name
          </label>
          <input
            type="text"
            name="name"
            value={user.name || ""}
            onChange={onProfileChange}
            placeholder="Full Name"
            className={inputClass}
          />
        </div>
        <div className="space-y-1">
          <label className="text-xs font-medium text-slate-500 flex items-center gap-1.5">
            <Mail size={14} className="text-slate-400" strokeWidth={2} />
            Email
          </label>
          <input
            type="email"
            name="email"
            value={user.email || ""}
            onChange={onProfileChange}
            placeholder="Email"
            className={inputClass}
          />
        </div>
      </div>

      {/* Password Section */}
      <div className="border-t border-slate-100 pt-6">
        <div className="flex items-center gap-2 mb-4">
          <div className="p-1.5 rounded-md bg-slate-100 text-slate-600">
            <KeyRound size={16} strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-slate-900">Change Password</h3>
        </div>

        <form onSubmit={handlePasswordSubmit} className="space-y-4">
          {passwordFields.map((field) => (
            <div key={field.name} className="relative">
              <input
                type={showPasswords[field.keyName] ? "text" : "password"}
                placeholder={field.label}
                value={passwordForm[field.name]}
                onChange={(e) =>
                  setPasswordForm({
                    ...passwordForm,
                    [field.name]: e.target.value,
                  })
                }
                className={`${inputClass} pr-10`}
              />
              <button
                type="button"
                onClick={() =>
                  setShowPasswords((prev) => ({
                    ...prev,
                    [field.keyName]: !prev[field.keyName],
                  }))
                }
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 rounded"
                aria-label={showPasswords[field.keyName] ? "Hide password" : "Show password"}
              >
                {showPasswords[field.keyName] ? (
                  <EyeOff size={18} strokeWidth={2} />
                ) : (
                  <Eye size={18} strokeWidth={2} />
                )}
              </button>
            </div>
          ))}

          <button
            type="submit"
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-sm font-medium shadow-sm shadow-blue-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
          >
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}