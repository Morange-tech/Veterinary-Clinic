import { useEffect, useState } from "react";

import DashboardLayout from "../../components/dashboard/clinic/DashboardLayout";

import ClinicSettingsCard from "../../components/clinic/settings/ClinicSettingsCard";
import BusinessSettingsCard from "../../components/clinic/settings/BusinessSettingsCard";
import NotificationSettingsCard from "../../components/clinic/settings/NotificationSettingsCard";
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
    let cancelled = false;
    const fetchSettings = async () => {
      const clinic = await getClinicSettings();
      const account = await getAccountSettings();
      if (!cancelled) {
        setSettings(clinic);
        setUser(account);
      }
    };
    fetchSettings();
    return () => {
      cancelled = true;
    };
  }, []);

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
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Settings</h1>
        <p className="text-slate-500 mt-1">Clinic configuration</p>
      </div>

      <div className="space-y-6">
        <ClinicSettingsCard settings={settings} onChange={handleChange} />

        <BusinessSettingsCard settings={settings} onChange={handleChange} />

        <NotificationSettingsCard settings={settings} setSettings={setSettings} />

        <AccountSettingsCard user={user} onProfileChange={handleProfileChange} onPasswordChange={changePassword} />

        <div className="flex justify-end">
          <button
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-emerald-600 text-white hover:bg-emerald-700 font-medium shadow-sm shadow-emerald-200 active:scale-[0.98] transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2"
          >
            Save Settings
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}