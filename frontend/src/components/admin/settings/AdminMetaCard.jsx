import { useState, useRef } from "react";
import { Pencil, Eye, EyeOff, X, KeyRound, Camera } from "lucide-react";

export default function AdminMetaCard({ admin, onAvatarChange }) {
  const [isPasswordOpen, setIsPasswordOpen] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [preview, setPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setPreview(url);
    onAvatarChange?.(url);
  };

  const openModal = () => {
    setPasswordError("");
    setPasswordSuccess(false);
    setNewPassword("");
    setConfirmPassword("");
    setIsPasswordOpen(true);
  };

  const closeModal = () => {
    setIsPasswordOpen(false);
    setNewPassword("");
    setConfirmPassword("");
    setPasswordError("");
    setPasswordSuccess(false);
  };

  const handleSavePassword = async (e) => {
    e?.preventDefault();
    setPasswordError("");
    if (!newPassword || !confirmPassword) {
      setPasswordError("Both fields are required.");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match.");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters.");
      return;
    }
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 900));
    setIsSaving(false);
    setPasswordSuccess(true);
    setTimeout(() => {
      closeModal();
    }, 1800);
  };

  const avatarSrc = preview || admin.avatar;

  return (
    <>
      <div className="p-5 lg:p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-5">
            {/* Avatar */}
            <div className="relative shrink-0">
              <div className="w-24 h-24 rounded-2xl overflow-hidden border-2 border-slate-100 bg-teal-100">
                {avatarSrc ? (
                  <img src={avatarSrc} alt={admin.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-3xl font-bold text-teal-700">
                      {admin.name?.charAt(0) ?? "A"}
                    </span>
                  </div>
                )}
              </div>
              <input type="file" accept="image/*" hidden ref={fileInputRef} onChange={handleFileChange} />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="absolute -bottom-2 -right-2 w-8 h-8 rounded-full bg-teal-600 text-white flex items-center justify-center shadow-md hover:bg-teal-700 transition-colors"
                title="Change avatar"
              >
                <Camera size={14} strokeWidth={2} />
              </button>
            </div>

            {/* Identity */}
            <div className="text-center sm:text-left">
              <h3 className="text-xl font-bold text-slate-900">{admin.name}</h3>
              <p className="text-sm text-teal-600 font-medium mt-0.5">{admin.role ?? "System Administrator"}</p>
              <p className="text-xs text-slate-400 mt-1">{admin.email}</p>
            </div>
          </div>

          {/* Change Password Button */}
          <button
            onClick={openModal}
            className="flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500 xl:w-[220px]"
          >
            <KeyRound size={16} strokeWidth={2} />
            Change Password
          </button>
        </div>
      </div>

      {/* Password Modal */}
      {isPasswordOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <div>
                <h4 className="text-lg font-bold text-slate-900">Change Password</h4>
                <p className="text-xs text-slate-500 mt-0.5">Update your admin account password</p>
              </div>
              <button onClick={closeModal} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                <X size={18} strokeWidth={2} className="text-slate-500" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="p-6 space-y-4">
              {/* New password */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">New Password</label>
                <div className="relative">
                  <input
                    type={showNew ? "text" : "password"}
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    placeholder="Min. 8 characters"
                    className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                  <button type="button" onClick={() => setShowNew((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showNew ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Confirm password */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 mb-1.5">Confirm Password</label>
                <div className="relative">
                  <input
                    type={showConfirm ? "text" : "password"}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Repeat new password"
                    className="w-full pr-10 pl-4 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                  />
                  <button type="button" onClick={() => setShowConfirm((p) => !p)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600">
                    {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {passwordError && <p className="text-sm text-red-600 font-medium">{passwordError}</p>}
              {passwordSuccess && <p className="text-sm text-emerald-600 font-medium">Password updated successfully!</p>}

              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={closeModal} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {isSaving ? "Saving…" : "Save Password"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
