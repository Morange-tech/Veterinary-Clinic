import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ClinicSettingsCard from "../../components/clinic/settings/ClinicSettingsCard";
import BusinessSettingsCard from "../../components/clinic/settings/BusinessSettingsCard";
import NotificationSettingsCard from "../../components/clinic/settings/NotificationSettingsCard";
import SecuritySettingsCard from "../../components/clinic/settings/AccountSettingsCard";
import AccountSettingsCard from "../../components/clinic/settings/AccountSettingsCard";

import {
  getClinicSettings,
  updateClinicSettings,
  changePassword,
  getAccountSettings,
  updateAccountSettings,
} from "../../api/clinic/settingsApi";

export default function SettingsManagement() {

  const [settings, setSettings] = useState(null);
  const [user, setUser] = useState(null);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings =
  async () => {

    const clinic =
      await getClinicSettings();

    const account =
      await getAccountSettings();

    setSettings(clinic);
    setUser(account);
  };

  const handleProfileChange =
    (e) => {

        const {
        name,
        value,
        } = e.target;

        setUser({
        ...user,
        [name]: value,
        });
    };

  const handleChange = (
    e
  ) => {
    const {
      name,
      value,
    } = e.target;

    setSettings({
      ...settings,
      [name]: value,
    });
  };

  const handleSave =
  async () => {

    await updateClinicSettings(
      settings
    );

    await updateAccountSettings(
      user
    );
  };

  if (!settings)
    return null;

  return (
    <DashboardLayout>

      <div className="mb-8">
        <h1 className="text-4xl font-bold">
          Settings
        </h1>

        <p className="text-slate-500">
          Clinic Configuration
        </p>
      </div>

      <div className="space-y-6">

        <ClinicSettingsCard
          settings={settings}
          onChange={handleChange}
        />

        <BusinessSettingsCard
          settings={settings}
          onChange={handleChange}
        />

        <NotificationSettingsCard
          settings={settings}
          setSettings={setSettings}
        />

        <AccountSettingsCard
            user={user}
            onProfileChange={
                handleProfileChange
            }
            onPasswordChange={
                changePassword
            }
        />

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className=" bg-emerald-600 text-white px-6 py-3 rounded-xl "
          >
            Save Settings
          </button>
        </div>

      </div>

    </DashboardLayout>
  );
}