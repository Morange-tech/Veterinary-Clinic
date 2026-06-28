import { useEffect, useState, useMemo, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import { Users, Search, Mail, Building2, Clock, Shield, Plus, Pencil, Trash2, AlertTriangle, X } from "lucide-react";
import { AgGridReact } from "ag-grid-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import AddManagerModal from "../../components/admin/managers/AddManagerModal";
import { clinicTheme } from "../../components/admin/clinics/clinicTheme";
import { getManagersWithClinics } from "../../api/admin/managersApi";

function formatLastOnline(dateString) {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return "Just now";
  if (diffMins < 60) return `${diffMins} min ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
}

function AvatarCell({ value }) {
  return (
    <img
      src={value}
      alt="Manager"
      className="w-10 h-10 rounded-full object-cover border border-slate-100"
    />
  );
}

function StatusBadge({ value }) {
  const isOnline = value === "active";
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
        isOnline ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${isOnline ? "bg-emerald-500" : "bg-slate-400"}`} />
      {isOnline ? "Online" : "Offline"}
    </span>
  );
}

const inputCls = "w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

function ConfirmDeactivateDialog({ open, managerName, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm flex flex-col gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-red-600" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Deactivate manager</p>
            <p className="text-xs text-slate-500 mt-0.5">Are you sure you want to set <span className="font-semibold">{managerName}</span> as an Old Manager?</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-medium hover:bg-red-700 transition-colors">Yes, deactivate</button>
        </div>
      </div>
    </div>
  );
}

function ConfirmSaveDialog({ open, onConfirm, onCancel }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-2xl shadow-2xl p-6 w-full max-w-sm flex flex-col gap-4 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
            <AlertTriangle size={20} className="text-amber-600" strokeWidth={2} />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-900">Confirm changes</p>
            <p className="text-xs text-slate-500 mt-0.5">Are you sure you want to save these modifications?</p>
          </div>
        </div>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="px-4 py-2 rounded-xl border border-slate-200 text-slate-600 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
          <button onClick={onConfirm} className="px-4 py-2 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors">Yes, save changes</button>
        </div>
      </div>
    </div>
  );
}

function EditManagerModal({ manager, onClose, onSave }) {
  const isOld = manager.managerStatus === "Old Manager";
  const [form, setForm] = useState({ ...manager });
  const [showConfirm, setShowConfirm] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleConfirm = () => {
    setShowConfirm(false);
    const updated = { ...form };
    if (updated.managerStatus === "Manager") updated.endedAt = null;
    onSave(updated);
  };

  return (
    <>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
        <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-lg flex flex-col z-10 overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${isOld ? "bg-slate-100" : "bg-teal-100"}`}>
                <Pencil size={16} className={isOld ? "text-slate-500" : "text-teal-700"} strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">Edit Manager</p>
                <p className="text-xs text-slate-500">{manager.name}</p>
              </div>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors">
              <X size={18} strokeWidth={2} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 overflow-y-auto max-h-[65vh] space-y-4">
            {isOld && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-50 border border-slate-200">
                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-200 text-slate-600">Old Manager</span>
                <span className="text-xs text-slate-500">since {new Date(manager.endedAt).toLocaleString("en-US", { dateStyle: "medium", timeStyle: "short" })}</span>
              </div>
            )}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelCls}>Full Name</label>
                <input name="name" value={form.name} onChange={handleChange} className={inputCls} />
              </div>
              <div>
                <label className={labelCls}>Phone</label>
                <input name="phone" value={form.phone} onChange={handleChange} className={inputCls} />
              </div>
            </div>
            <div>
              <label className={labelCls}>Email</label>
              <input name="email" value={form.email} onChange={handleChange} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Clinic</label>
              <input name="clinic" value={form.clinic} onChange={handleChange} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Manager Status</label>
              <select name="managerStatus" value={form.managerStatus || "Manager"} onChange={handleChange} className={inputCls}>
                <option value="Manager">Manager</option>
                <option value="Old Manager">Old Manager</option>
              </select>
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 px-6 py-4 border-t border-slate-100">
            <button onClick={onClose} className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
            <button onClick={() => setShowConfirm(true)} className="px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-colors">Save changes</button>
          </div>
        </div>
      </div>
      <ConfirmSaveDialog open={showConfirm} onConfirm={handleConfirm} onCancel={() => setShowConfirm(false)} />
    </>
  );
}

export default function UserManagement() {
  const [managers, setManagers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editTarget, setEditTarget] = useState(null);
  const [deactivateTarget, setDeactivateTarget] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("action") === "add") {
      setIsAddModalOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  useEffect(() => {
    const loadManagers = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getManagersWithClinics();
        setManagers(data);
      } catch (err) {
        setError(err.message || "Failed to load managers");
      } finally {
        setLoading(false);
      }
    };
    loadManagers();
  }, []);

  const handleAddManager = (newManager) => {
    setManagers((prev) => [{ ...newManager, managerStatus: "Manager", endedAt: null }, ...prev]);
  };

  const handleDeactivate = useCallback((manager) => {
    setDeactivateTarget(manager);
  }, []);

  const confirmDeactivate = useCallback(() => {
    setManagers((prev) =>
      prev.map((m) =>
        m.id === deactivateTarget.id
          ? { ...m, managerStatus: "Old Manager", endedAt: new Date().toISOString() }
          : m
      )
    );
    setDeactivateTarget(null);
  }, [deactivateTarget]);

  const handleSaveEdit = useCallback((updated) => {
    setManagers((prev) => prev.map((m) => m.id === updated.id ? updated : m));
    setEditTarget(null);
  }, []);

  const sortedManagers = useMemo(() => {
    const active = managers.filter((m) => m.managerStatus !== "Old Manager");
    const old = managers.filter((m) => m.managerStatus === "Old Manager");
    return [...active, ...old];
  }, [managers]);

  const filteredManagers = useMemo(() => {
    if (!searchTerm.trim()) return sortedManagers;
    const term = searchTerm.toLowerCase();
    return sortedManagers.filter(
      (m) =>
        m.name.toLowerCase().includes(term) ||
        m.email.toLowerCase().includes(term) ||
        m.clinic.toLowerCase().includes(term)
    );
  }, [sortedManagers, searchTerm]);

  const ActionCell = useCallback(({ data }) => {
    const isOld = data.managerStatus === "Old Manager";
    return (
      <div className="flex items-center gap-2">
        <button
          onClick={() => setEditTarget(data)}
          title="Edit manager"
          className="p-1.5 rounded-lg bg-teal-50 text-teal-700 hover:bg-teal-100 transition-colors"
        >
          <Pencil size={14} strokeWidth={2} />
        </button>
        {!isOld && (
          <button
            onClick={() => handleDeactivate(data)}
            title="Deactivate manager"
            className="p-1.5 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={14} strokeWidth={2} />
          </button>
        )}
      </div>
    );
  }, [handleDeactivate]);

  const RoleCell = useCallback(({ data }) => {
    const isOld = data.managerStatus === "Old Manager";
    if (isOld) {
      return (
        <div className="flex flex-col gap-0.5">
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-slate-100 text-slate-500 self-start">
            Old Manager
          </span>
          {data.endedAt && (
            <span className="text-[10px] text-slate-400 leading-tight">
              {new Date(data.endedAt).toLocaleString("en-US", { dateStyle: "short", timeStyle: "short" })}
            </span>
          )}
        </div>
      );
    }
    return (
      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold bg-teal-100 text-teal-700">
        Manager
      </span>
    );
  }, []);

  const columnDefs = useMemo(
    () => [
      {
        field: "avatar",
        headerName: "",
        flex: 0.5,
        minWidth: 60,
        sortable: false,
        filter: false,
        cellRenderer: AvatarCell,
      },
      {
        field: "name",
        headerName: "Manager",
        flex: 1.2,
        minWidth: 160,
        cellClass: "font-semibold text-slate-900",
      },
      {
        field: "email",
        headerName: "Email",
        flex: 1.3,
        minWidth: 180,
        cellClass: "text-slate-600",
      },
      {
        field: "phone",
        headerName: "Phone",
        flex: 1,
        minWidth: 140,
        cellClass: "text-slate-600",
      },
      {
        field: "clinic",
        headerName: "Clinic",
        flex: 1.3,
        minWidth: 160,
        cellClass: "text-slate-700",
      },
      {
        headerName: "Role / Status",
        flex: 1.2,
        minWidth: 150,
        sortable: false,
        cellRenderer: RoleCell,
      },
      {
        field: "clinicStatus",
        headerName: "Clinic Status",
        flex: 0.9,
        minWidth: 110,
        cellRenderer: StatusBadge,
      },
      {
        field: "lastOnline",
        headerName: "Last Online",
        flex: 1,
        minWidth: 130,
        valueFormatter: (params) => formatLastOnline(params.value),
        cellClass: "text-slate-600",
      },
      {
        headerName: "Action",
        flex: 0.7,
        minWidth: 100,
        sortable: false,
        filter: false,
        cellRenderer: ActionCell,
      },
    ],
    [ActionCell, RoleCell]
  );

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-sm font-medium">Loading managers...</span>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="rounded-xl bg-red-50 border border-red-100 p-5 text-sm text-red-700">{error}</div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="w-full overflow-x-hidden">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
              <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
                <Users size={24} strokeWidth={2} />
              </div>
              Managers
            </h1>
            <p className="text-slate-500 text-sm mt-1">Manage all clinic managers and their personal information.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-4 py-2 rounded-xl border border-slate-100 shadow-sm">
              <Shield size={16} strokeWidth={2} />
              {managers.length} managers registered
            </div>
            <button
              onClick={() => setIsAddModalOpen(true)}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <Plus size={18} strokeWidth={2} />
              Add Manager
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mb-5 relative max-w-md">
          <Search size={18} strokeWidth={2} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search managers, email, or clinic..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
          />
        </div>

        {/* Managers Table */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <AgGridReact
            theme={clinicTheme}
            rowData={filteredManagers}
            columnDefs={columnDefs}
            defaultColDef={{ sortable: true, resizable: true }}
            rowHeight={56}
            headerHeight={48}
            suppressRowClickSelection
            domLayout="autoHeight"
            pagination
            paginationPageSize={10}
            paginationPageSizeSelector={[10, 20, 50]}
            getRowStyle={(params) =>
              params.data.managerStatus === "Old Manager"
                ? { background: "#f8fafc", opacity: 0.75 }
                : undefined
            }
          />
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <Users size={20} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Managers</p>
              <p className="text-lg font-bold text-slate-900">{managers.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-blue-100 text-blue-700">
              <Building2 size={20} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Clinics Covered</p>
              <p className="text-lg font-bold text-slate-900">
                {new Set(managers.map((m) => m.clinic)).size}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-emerald-100 text-emerald-700">
              <Clock size={20} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Online Today</p>
              <p className="text-lg font-bold text-slate-900">
                {managers.filter((m) => new Date(m.lastOnline).toDateString() === new Date().toDateString()).length}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-3">
            <div className="p-2 rounded-xl bg-purple-100 text-purple-700">
              <Mail size={20} strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Active Emails</p>
              <p className="text-lg font-bold text-slate-900">{managers.length}</p>
            </div>
          </div>
        </div>
        <AddManagerModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAddManager}
        />
        {editTarget && (
          <EditManagerModal
            manager={editTarget}
            onClose={() => setEditTarget(null)}
            onSave={handleSaveEdit}
          />
        )}
        <ConfirmDeactivateDialog
          open={!!deactivateTarget}
          managerName={deactivateTarget?.name}
          onConfirm={confirmDeactivate}
          onCancel={() => setDeactivateTarget(null)}
        />
      </div>
    </DashboardLayout>
  );
}
