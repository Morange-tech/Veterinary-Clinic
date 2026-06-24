import { useState } from "react";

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

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    onPasswordChange(passwordForm);
  };

  return (
    <div className="bg-white rounded-3xl border p-6">

      <h2 className="text-2xl font-bold mb-6">
        My Account
      </h2>

      {/* Profile Picture */}

      <div className="flex items-center gap-5 mb-8">
        <img
          src={
            user.profile_image_url ||
            "https://placehold.co/120x120"
          }
          alt="Profile"
          className="
            w-24
            h-24
            rounded-full
            object-cover
            border
          "
        />

        <div>
          <input
            type="text"
            name="profile_image_url"
            value={user.profile_image_url || ""}
            onChange={onProfileChange}
            placeholder="Profile Image URL"
            className="
              border
              rounded-xl
              p-3
              w-full
            "
          />

          <p className="text-xs text-slate-500 mt-2">
            Upload support can be added later.
          </p>
        </div>
      </div>

      {/* Profile Information */}

      <div className="grid md:grid-cols-2 gap-4 mb-8">

        <input
          type="text"
          name="name"
          value={user.name || ""}
          onChange={onProfileChange}
          placeholder="Full Name"
          className="
            border
            rounded-xl
            p-3
          "
        />

        <input
          type="email"
          name="email"
          value={user.email || ""}
          onChange={onProfileChange}
          placeholder="Email"
          className="
            border
            rounded-xl
            p-3
          "
        />

      </div>

      {/* Password Section */}

      <div className="border-t pt-6">

        <h3 className="font-semibold text-lg mb-4">
          Change Password
        </h3>

        <form
          onSubmit={handlePasswordSubmit}
          className="space-y-4"
        >

          <input
            type="password"
            placeholder="Current Password"
            value={passwordForm.currentPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                currentPassword:
                  e.target.value,
              })
            }
            className="
              border
              rounded-xl
              p-3
              w-full
            "
          />

          <input
            type="password"
            placeholder="New Password"
            value={passwordForm.newPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                newPassword:
                  e.target.value,
              })
            }
            className="
              border
              rounded-xl
              p-3
              w-full
            "
          />

          <input
            type="password"
            placeholder="Confirm Password"
            value={passwordForm.confirmPassword}
            onChange={(e) =>
              setPasswordForm({
                ...passwordForm,
                confirmPassword:
                  e.target.value,
              })
            }
            className="
              border
              rounded-xl
              p-3
              w-full
            "
          />

          <button
            type="submit"
            className="
              bg-blue-600
              text-white
              px-5
              py-3
              rounded-xl
            "
          >
            Update Password
          </button>

        </form>

      </div>

    </div>
  );
}