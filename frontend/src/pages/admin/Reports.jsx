import { useEffect, useState } from "react";
import { BarChart3, Download, FileText, Calendar, Building2, User, MapPin, Activity } from "lucide-react";

import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { getClinicReports } from "../../api/admin/reportsApi";

function ReportTypeCard({ type, selected, onClick }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border transition-all ${
        selected
          ? "border-teal-600 bg-teal-50 text-teal-700"
          : "border-slate-100 bg-white text-slate-600 hover:border-slate-200 hover:bg-slate-50"
      }`}
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg ${selected ? "bg-teal-100 text-teal-700" : "bg-slate-100 text-slate-500"}`}>
          <FileText size={18} strokeWidth={2} />
        </div>
        <span className="font-semibold text-sm">{type}</span>
      </div>
    </button>
  );
}

function StatusBadge({ status }) {
  const isActive = status === "active";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${
        isActive ? "bg-emerald-100 text-emerald-700" : "bg-slate-100 text-slate-500"
      }`}
    >
      {isActive ? "Active" : "Inactive"}
    </span>
  );
}

export default function Reports() {
  const [clinics, setClinics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedClinic, setSelectedClinic] = useState(null);
  const [selectedReportType, setSelectedReportType] = useState("Activity Summary");
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    const loadReports = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getClinicReports();
        setClinics(data);
        setSelectedClinic(data[0] || null);
      } catch (err) {
        setError(err.message || "Failed to load reports");
      } finally {
        setLoading(false);
      }
    };
    loadReports();
  }, []);

  const handleDownload = async () => {
    if (!selectedClinic) return;
    setDownloading(true);
    setTimeout(() => {
      const reportData = {
        clinic: selectedClinic,
        reportType: selectedReportType,
        generatedAt: new Date().toISOString(),
      };
      const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${selectedClinic.name.replace(/\s+/g, "_")}_${selectedReportType.replace(/\s+/g, "_")}.pdf`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      setDownloading(false);
    }, 1200);
  };

  if (loading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-96 rounded-2xl border border-slate-100 bg-white shadow-sm">
          <div className="flex items-center gap-3 text-slate-500">
            <div className="w-5 h-5 border-2 border-slate-300 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-sm font-medium">Loading reports...</span>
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
        <div className="mb-6">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <BarChart3 size={24} strokeWidth={2} />
            </div>
            Reports
          </h1>
          <p className="text-slate-500 text-sm mt-1">Generate and download clinic reports in PDF format.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Clinics List */}
          <div className="lg:col-span-1 bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
            <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4">Select Clinic</h2>
            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {clinics.map((clinic) => (
                <button
                  key={clinic.id}
                  onClick={() => setSelectedClinic(clinic)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedClinic?.id === clinic.id
                      ? "border-teal-600 bg-teal-50"
                      : "border-slate-100 bg-white hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <p className={`font-semibold text-sm ${selectedClinic?.id === clinic.id ? "text-teal-700" : "text-slate-900"}`}>
                        {clinic.name}
                      </p>
                      <p className="text-xs text-slate-500 mt-1 flex items-center gap-1">
                        <MapPin size={12} strokeWidth={2} />
                        {clinic.city}
                      </p>
                    </div>
                    <StatusBadge status={clinic.status} />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Report Builder */}
          <div className="lg:col-span-2 space-y-6">
            {selectedClinic && (
              <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
                <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4">Report Preview</h2>
                <div className="rounded-xl border border-slate-100 overflow-hidden mb-6">
                  <div className="h-24 bg-gradient-to-r from-teal-600 to-emerald-500" />
                  <div className="px-5 pb-5 -mt-10">
                    <div className="bg-white rounded-xl border border-slate-100 shadow-sm p-5">
                      <div className="flex items-start gap-4">
                        <div className="p-3 rounded-xl bg-teal-100 text-teal-700">
                          <Building2 size={24} strokeWidth={2} />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-slate-900">{selectedClinic.name}</h3>
                          <p className="text-sm text-slate-500 flex items-center gap-3 mt-1 flex-wrap">
                            <span className="flex items-center gap-1">
                              <MapPin size={14} strokeWidth={2} />
                              {selectedClinic.city}
                            </span>
                            <span className="flex items-center gap-1">
                              <User size={14} strokeWidth={2} />
                              {selectedClinic.manager}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar size={14} strokeWidth={2} />
                              {selectedClinic.createdAt}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wide mb-3">Report Type</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {selectedClinic.reportTypes.map((type) => (
                    <ReportTypeCard
                      key={type}
                      type={type}
                      selected={selectedReportType === type}
                      onClick={() => setSelectedReportType(type)}
                    />
                  ))}
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 mb-6">
                  <div className="flex items-center gap-3">
                    <Activity size={18} strokeWidth={2} className="text-teal-600" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{selectedReportType}</p>
                      <p className="text-xs text-slate-500">
                        This report will contain the latest {selectedReportType.toLowerCase()} for {selectedClinic.name}.
                      </p>
                    </div>
                  </div>
                </div>

                <button
                  onClick={handleDownload}
                  disabled={downloading}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-semibold px-6 py-3 rounded-xl transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
                >
                  {downloading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <Download size={18} strokeWidth={2} />
                      Download PDF
                    </>
                  )}
                </button>
              </div>
            )}

            {/* Recent Downloads */}
            <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5">
              <h2 className="text-base font-bold text-slate-900 tracking-tight mb-4">Available Reports</h2>
              <div className="space-y-3">
                {clinics.slice(0, 3).map((clinic) => (
                  <div
                    key={clinic.id}
                    className="flex items-center justify-between p-4 rounded-xl bg-slate-50 border border-slate-100"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-teal-100 text-teal-700">
                        <FileText size={18} strokeWidth={2} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{clinic.name}</p>
                        <p className="text-xs text-slate-500">Activity Summary</p>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setSelectedClinic(clinic);
                        setSelectedReportType("Activity Summary");
                      }}
                      className="text-sm font-medium text-teal-600 hover:text-teal-700 px-3 py-1.5 rounded-lg hover:bg-teal-50 transition-colors"
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
