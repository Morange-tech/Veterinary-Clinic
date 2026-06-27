import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus, Building2 } from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import ClinicsTable from "../../components/admin/clinics/ClinicsTable";
import ClinicEditModal from "../../components/admin/clinics/ClinicEditModal";
import AddClinicModal from "../../components/admin/clinics/AddClinicModal";
import {
  getAdminClinics,
  addAdminClinic,
  updateAdminClinic,
  toggleClinicStatus,
} from "../../api/admin/clinicApi";

export default function ClinicsManagement() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  useEffect(() => {
    if (searchParams.get("action") === "add") {
      setIsAddModalOpen(true);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const loadClinics = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAdminClinics();
      setClinics(data);
    } catch (err) {
      setError(err.message || "Failed to load clinics");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadClinics();
  }, []);

  const handleView = (id) => {
    navigate(`/admin/clinics/${id}`);
  };

  const handleEdit = (clinic) => {
    setSelectedClinic(clinic);
    setIsEditModalOpen(true);
  };

  const handleSave = async (id, data) => {
    const updated = await updateAdminClinic(id, data);
    setClinics(updated);
  };

  const handleAdd = async (data) => {
    const updated = await addAdminClinic(data);
    setClinics(updated);
  };

  const handleToggleStatus = async (id) => {
    const updated = await toggleClinicStatus(id);
    setClinics(updated);
  };

  return (
    <DashboardLayout>
      <div className="w-full overflow-x-hidden">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mb-1">
              Veterinary Clinics
            </h1>
            <p className="text-slate-500 text-sm">
              Manage all registered veterinary centers from one place.
            </p>
          </div>
          <button onClick={() => setIsAddModalOpen(true)} className="self-start sm:self-auto flex items-center gap-2 px-5 py-2.5 rounded-xl bg-teal-600 text-white text-sm font-medium hover:bg-teal-700 transition-all duration-200 outline-none focus-visible:ring-2 focus-visible:ring-teal-500">
            <Plus size={18} strokeWidth={2} />
            Add Clinic
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 mb-6">
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-teal-100 flex items-center justify-center">
              <Building2 className="text-teal-700 w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Total Clinics</p>
              <p className="text-xl font-bold text-slate-900 tracking-tight">{clinics.length}</p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-600" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Active</p>
              <p className="text-xl font-bold text-slate-900 tracking-tight">
                {clinics.filter((c) => c.status === "active").length}
              </p>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4">
            <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-500" />
            </div>
            <div>
              <p className="text-xs text-slate-500 font-medium">Inactive</p>
              <p className="text-xl font-bold text-slate-900 tracking-tight">
                {clinics.filter((c) => c.status === "inactive").length}
              </p>
            </div>
          </div>
        </div>

        {/* Error */}
        {error && (
          <div className="mb-6 rounded-xl bg-red-50 border border-red-100 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}
        {loading ? (
          <div className="flex items-center justify-center h-64 rounded-2xl border border-slate-100 bg-white shadow-sm">
            <div className="flex items-center gap-3 text-slate-500">
              <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
              <span className="text-sm font-medium">Loading clinics...</span>
            </div>
          </div>
        ) : (
          <ClinicsTable
            clinics={clinics}
            onView={handleView}
            onEdit={handleEdit}
            onToggleStatus={handleToggleStatus}
          />
        )}

        {/* Edit Modal */}
        <ClinicEditModal
          clinic={selectedClinic}
          isOpen={isEditModalOpen}
          onClose={() => setIsEditModalOpen(false)}
          onSave={handleSave}
        />

        {/* Add Modal */}
        <AddClinicModal
          isOpen={isAddModalOpen}
          onClose={() => setIsAddModalOpen(false)}
          onAdd={handleAdd}
        />
      </div>
    </DashboardLayout>
  );
}
