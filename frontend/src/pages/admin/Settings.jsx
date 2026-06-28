import { useEffect, useState, useMemo } from "react";
import { Settings as SettingsIcon, Users, Shield, Check, Search, Save, UserCircle } from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { getManagersForSettings, updateManagerPrivileges, availablePrivileges } from "../../api/admin/settingsApi";
import AdminMetaCard from "../../components/admin/settings/AdminMetaCard";
import AdminInfosCard from "../../components/admin/settings/AdminInfosCard";
import AdminAddressCard from "../../components/admin/settings/AdminAddressCard";

const MOCK_ADMIN = {
  firstName: "System",
  lastName:  "Administrator",
  name:      "System Administrator",
  email:     "admin@vetcare.cm",
  role:      "System Administrator",
  avatar:    null,
  phone:     "+237 699 000 001",
  phone2:    "",
  city:      "Douala",
  country:   "Cameroon",
  website:   "https://vetcare.cm",
  position:  "System Administrator",
};

function PrivilegeToggle({ privilege, checked, onChange, disabled }) {
  return (
    <label
      className={`flex items-center justify-between p-3 rounded-xl border transition-colors cursor-pointer ${
        checked ? "border-teal-600 bg-teal-50" : "border-slate-100 bg-white hover:bg-slate-50"
      } ${disabled ? "opacity-50 cursor-not-allowed" : ""}`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${checked ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-500"}`}>
          <Shield size={16} strokeWidth={2} />
        </div>
        <div>
          <p className={`text-sm font-semibold ${checked ? "text-teal-700" : "text-slate-900"}`}>{privilege.label}</p>
          <p className="text-xs text-slate-500">{privilege.description}</p>
        </div>
      </div>
      <div
        className={`w-11 h-6 rounded-full relative transition-colors ${checked ? "bg-teal-600" : "bg-slate-200"}`}
      >
        <input
          type="checkbox"
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="sr-only"
        />
        <span
          className={`absolute top-1 left-1 w-4 h-4 rounded-full bg-white transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </div>
    </label>
  );
}

function ManagerCard({ manager, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        selected ? "border-teal-600 bg-teal-50" : "border-slate-100 bg-white hover:bg-slate-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <img src={manager.avatar} alt={manager.name} className="w-12 h-12 rounded-full object-cover border border-slate-100" />
        <div className="min-w-0 flex-1">
          <p className={`font-semibold text-sm truncate ${selected ? "text-teal-700" : "text-slate-900"}`}>
            {manager.name}
          </p>
          <p className="text-xs text-slate-500 truncate">{manager.clinic}</p>
          <p className="text-xs text-slate-400 mt-0.5">
            {manager.privileges.length} privilege{manager.privileges.length !== 1 ? "s" : ""}
          </p>
        </div>
        {selected && <Check size={18} strokeWidth={2} className="text-teal-600 shrink-0" />}
      </div>
    </button>
  );
}

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [adminData, setAdminData] = useState(MOCK_ADMIN);

  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedManagerId, setSelectedManagerId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const loadManagers = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getManagersForSettings();
        setManagers(data);
        setSelectedManagerId(data[0]?.id || null);
      } catch (err) {
        setError(err.message || "Failed to load managers");
      } finally {
        setLoading(false);
      }
    };
    loadManagers();
  }, []);

  const filteredManagers = useMemo(() => {
    if (!searchTerm.trim()) return managers;
    const term = searchTerm.toLowerCase();
    return managers.filter(
      (m) =>
        m.name.toLowerCase().includes(term) ||
        m.email.toLowerCase().includes(term) ||
        m.clinic.toLowerCase().includes(term)
    );
  }, [managers, searchTerm]);

  const selectedManager = useMemo(
    () => managers.find((m) => m.id === selectedManagerId),
    [managers, selectedManagerId]
  );

  const togglePrivilege = (privilegeId) => {
    if (!selectedManager) return;
    const hasPrivilege = selectedManager.privileges.includes(privilegeId);
    const updatedPrivileges = hasPrivilege
      ? selectedManager.privileges.filter((p) => p !== privilegeId)
      : [...selectedManager.privileges, privilegeId];

    setManagers((prev) =>
      prev.map((m) => (m.id === selectedManagerId ? { ...m, privileges: updatedPrivileges } : m))
    );
    setSaved(false);
  };

  const handleSave = async () => {
    if (!selectedManager) return;
    setSaving(true);
    setSaved(false);
    try {
      await updateManagerPrivileges(selectedManager.id, selectedManager.privileges);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    } catch (err) {
      setError(err.message || "Failed to save privileges");
    } finally {
      setSaving(false);
    }
  };

  const TABS = [
    { id: "profile",     label: "My Profile",   icon: UserCircle   },
    { id: "permissions", label: "Permissions",   icon: Shield       },
  ];

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <SettingsIcon size={24} strokeWidth={2} />
            </div>
            Settings
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage your profile and manager permissions.</p>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                activeTab === id
                  ? "bg-white text-teal-700 shadow-sm"
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <Icon size={16} strokeWidth={2} />
              {label}
            </button>
          ))}
        </div>

        {/* ── Profile Tab ── */}
        {activeTab === "profile" && (
          <div className="space-y-5">
            <AdminMetaCard
              admin={adminData}
              onAvatarChange={(url) => setAdminData((prev) => ({ ...prev, avatar: url }))}
            />
            <AdminInfosCard
              admin={adminData}
              onSave={(updated) => setAdminData(updated)}
            />
            <AdminAddressCard
              admin={adminData}
              onSave={(updated) => setAdminData(updated)}
            />
          </div>
        )}

        {/* ── Permissions Tab ── */}
        {activeTab === "permissions" && (
          <>
            {loading ? (
              <div className="flex items-center justify-center h-72 rounded-2xl border border-slate-100 bg-white shadow-sm">
                <div className="flex items-center gap-3 text-slate-500">
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
                  <span className="text-sm font-medium">Loading managers…</span>
                </div>
              </div>
            ) : error ? (
              <div className="rounded-xl bg-red-50 border border-red-100 p-5 text-sm text-red-700">{error}</div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Managers List */}
                <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4 flex items-center gap-2">
                    <Users size={18} strokeWidth={2} />
                    Managers
                  </h2>
                  <div className="relative mb-4">
                    <Search size={16} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search managers..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
                    />
                  </div>
                  <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
                    {filteredManagers.map((manager) => (
                      <ManagerCard
                        key={manager.id}
                        manager={manager}
                        selected={selectedManagerId === manager.id}
                        onClick={() => setSelectedManagerId(manager.id)}
                      />
                    ))}
                  </div>
                </div>

                {/* Privileges Panel */}
                <div className="lg:col-span-2 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                  {selectedManager ? (
                    <>
                      <div className="flex items-center gap-4 mb-6 pb-5 border-b border-slate-100">
                        <img
                          src={selectedManager.avatar}
                          alt={selectedManager.name}
                          className="w-16 h-16 rounded-2xl object-cover border border-slate-100"
                        />
                        <div>
                          <h2 className="text-lg font-bold text-slate-900 tracking-tight">{selectedManager.name}</h2>
                          <p className="text-sm text-slate-500">{selectedManager.email}</p>
                          <p className="text-sm text-slate-600 mt-0.5">{selectedManager.clinic}</p>
                        </div>
                      </div>

                      <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-4">Privileges</h3>
                      <div className="space-y-3 mb-6">
                        {availablePrivileges.map((privilege) => (
                          <PrivilegeToggle
                            key={privilege.id}
                            privilege={privilege}
                            checked={selectedManager.privileges.includes(privilege.id)}
                            onChange={() => togglePrivilege(privilege.id)}
                          />
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={handleSave}
                          disabled={saving}
                          className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold px-5 py-2.5 rounded-xl transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                        >
                          {saving ? (
                            <>
                              <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              Saving...
                            </>
                          ) : (
                            <>
                              <Save size={18} strokeWidth={2} />
                              Save Changes
                            </>
                          )}
                        </button>
                        {saved && (
                          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-700 bg-emerald-100 px-3 py-1.5 rounded-lg">
                            <Check size={16} strokeWidth={2} />
                            Saved
                          </span>
                        )}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-16 text-slate-500">Select a manager to edit privileges.</div>
                  )}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </DashboardLayout>
  );
}
