import { useState, useMemo } from "react";
import { Stethoscope, Search, Filter, Star, Briefcase, Phone, Building2, Grid3X3, List } from "lucide-react";
import { AgGridReact } from "ag-grid-react";
import DashboardLayout from "../../components/dashboard/admin/DashboardLayout";
import { clinicTheme } from "../../components/admin/clinics/clinicTheme";

const ALL_VETS = [
  { id: 1,  first_name: "Michael",   last_name: "Johnson",   specialty: "General Practice", years_experience: 8,  phone: "+237 699 123 456", rating: 4.8, is_available: true,  clinic: "VetCare Douala Akwa",  image_url: "https://randomuser.me/api/portraits/men/32.jpg",   bio: "Experienced veterinarian specializing in preventive care." },
  { id: 2,  first_name: "Sarah",     last_name: "Williams",  specialty: "Surgery",          years_experience: 6,  phone: "+237 677 555 111", rating: 4.7, is_available: true,  clinic: "VetCare Douala Akwa",  image_url: "https://randomuser.me/api/portraits/women/44.jpg", bio: "Specialist in small animal surgery." },
  { id: 3,  first_name: "David",     last_name: "Brown",     specialty: "Vaccination",      years_experience: 4,  phone: "+237 688 999 111", rating: 4.5, is_available: false, clinic: "VetCare Bonanjo",      image_url: "https://randomuser.me/api/portraits/men/85.jpg",   bio: "Vaccination and pet wellness specialist." },
  { id: 4,  first_name: "Amina",     last_name: "Nkeng",     specialty: "Dermatology",      years_experience: 9,  phone: "+237 699 001 122", rating: 4.9, is_available: true,  clinic: "VetCare Bonanjo",      image_url: "https://randomuser.me/api/portraits/women/68.jpg", bio: "Skin and coat specialist for all breeds." },
  { id: 5,  first_name: "Patrick",   last_name: "Tchoupo",   specialty: "Dentistry",        years_experience: 5,  phone: "+237 677 300 400", rating: 4.6, is_available: true,  clinic: "VetCare Yaoundé",      image_url: "https://randomuser.me/api/portraits/men/11.jpg",   bio: "Dental health and oral care expert." },
  { id: 6,  first_name: "Cécile",    last_name: "Mbouda",    specialty: "General Practice", years_experience: 7,  phone: "+237 666 500 600", rating: 4.4, is_available: false, clinic: "VetCare Yaoundé",      image_url: "https://randomuser.me/api/portraits/women/12.jpg", bio: "General veterinary medicine and diagnostics." },
  { id: 7,  first_name: "Théodore",  last_name: "Fongang",   specialty: "Surgery",          years_experience: 11, phone: "+237 699 700 800", rating: 4.9, is_available: true,  clinic: "VetCare Bafoussam",    image_url: "https://randomuser.me/api/portraits/men/55.jpg",   bio: "Senior surgeon with over a decade of experience." },
  { id: 8,  first_name: "Nathalie",  last_name: "Kamga",     specialty: "Nutrition",        years_experience: 3,  phone: "+237 677 800 900", rating: 4.3, is_available: true,  clinic: "VetCare Bafoussam",    image_url: "https://randomuser.me/api/portraits/women/22.jpg", bio: "Animal nutrition and diet specialist." },
  { id: 9,  first_name: "Lionel",    last_name: "Abega",     specialty: "Vaccination",      years_experience: 6,  phone: "+237 699 100 200", rating: 4.6, is_available: true,  clinic: "VetCare Limbe",        image_url: "https://randomuser.me/api/portraits/men/66.jpg",   bio: "Preventive medicine and vaccination programs." },
  { id: 10, first_name: "Diane",     last_name: "Ngassa",    specialty: "Ophthalmology",    years_experience: 8,  phone: "+237 666 200 300", rating: 4.7, is_available: false, clinic: "VetCare Limbe",        image_url: "https://randomuser.me/api/portraits/women/33.jpg", bio: "Eye diseases in small and large animals." },
  { id: 11, first_name: "Romuald",   last_name: "Njike",     specialty: "General Practice", years_experience: 5,  phone: "+237 677 400 500", rating: 4.5, is_available: true,  clinic: "VetCare Bamenda",      image_url: "https://randomuser.me/api/portraits/men/77.jpg",   bio: "Broad-spectrum animal healthcare." },
  { id: 12, first_name: "Sandrine",  last_name: "Tchatchou", specialty: "Surgery",          years_experience: 7,  phone: "+237 699 500 600", rating: 4.8, is_available: true,  clinic: "VetCare Bamenda",      image_url: "https://randomuser.me/api/portraits/women/55.jpg", bio: "Orthopedic and soft-tissue surgery." },
  { id: 13, first_name: "Gustave",   last_name: "Moutabi",   specialty: "Cardiology",       years_experience: 10, phone: "+237 677 600 700", rating: 4.9, is_available: true,  clinic: "VetCare Bonabert",     image_url: "https://randomuser.me/api/portraits/men/44.jpg",   bio: "Cardiac and respiratory specialist." },
  { id: 14, first_name: "Céleste",   last_name: "Ewondo",    specialty: "Dermatology",      years_experience: 4,  phone: "+237 666 700 800", rating: 4.4, is_available: false, clinic: "VetCare Bonabert",     image_url: "https://randomuser.me/api/portraits/women/77.jpg", bio: "Allergy and skin condition management." },
];

const CLINICS = ["All Clinics", ...Array.from(new Set(ALL_VETS.map((v) => v.clinic)))];
const AVAILABILITY = ["All", "Available", "Unavailable"];

function AvailabilityBadge({ value }) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${
      value ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
    }`}>
      {value ? "Available" : "Unavailable"}
    </span>
  );
}

function RatingCell({ value }) {
  return (
    <span className="inline-flex items-center gap-1 text-sm font-semibold text-slate-900">
      <Star size={13} className="fill-amber-400 text-amber-400" strokeWidth={2} />
      {value}
    </span>
  );
}

function AvatarNameCell({ data }) {
  return (
    <div className="flex items-center gap-2.5">
      <img src={data.image_url} alt="" className="w-8 h-8 rounded-full object-cover border border-slate-100 shrink-0" />
      <span className="font-semibold text-slate-900 text-sm">Dr. {data.first_name} {data.last_name}</span>
    </div>
  );
}

function VetCard({ vet }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden hover:shadow-md transition-all duration-200 flex flex-col">
      <div className="h-40 bg-slate-100 relative">
        <img
          src={vet.image_url}
          alt={`Dr. ${vet.first_name} ${vet.last_name}`}
          className="w-full h-full object-cover"
        />
        <span className={`absolute top-3 right-3 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
          vet.is_available ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
        }`}>
          {vet.is_available ? "Available" : "Unavailable"}
        </span>
      </div>
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div>
          <p className="text-sm font-bold text-slate-900">Dr. {vet.first_name} {vet.last_name}</p>
          <p className="text-xs text-teal-600 font-medium">{vet.specialty}</p>
        </div>
        <p className="text-xs text-slate-500 line-clamp-2">{vet.bio}</p>
        <div className="pt-2 border-t border-slate-100 space-y-1.5 mt-auto">
          <p className="text-xs text-slate-600 flex items-center gap-2">
            <Building2 size={12} className="text-teal-500 shrink-0" strokeWidth={2} />
            {vet.clinic}
          </p>
          <p className="text-xs text-slate-600 flex items-center gap-2">
            <Briefcase size={12} className="text-slate-400 shrink-0" strokeWidth={2} />
            {vet.years_experience} yrs experience
          </p>
          <p className="text-xs text-slate-600 flex items-center gap-2">
            <Phone size={12} className="text-slate-400 shrink-0" strokeWidth={2} />
            {vet.phone}
          </p>
          <p className="text-xs font-semibold text-slate-900 flex items-center gap-1">
            <Star size={12} className="fill-amber-400 text-amber-400" strokeWidth={2} />
            {vet.rating}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function VeterinariansMonitoring() {
  const [search, setSearch] = useState("");
  const [clinicFilter, setClinicFilter] = useState("All Clinics");
  const [availFilter, setAvailFilter] = useState("All");
  const [viewMode, setViewMode] = useState("grid");

  const filtered = useMemo(() => {
    return ALL_VETS.filter((v) => {
      const matchClinic = clinicFilter === "All Clinics" || v.clinic === clinicFilter;
      const matchAvail =
        availFilter === "All" ||
        (availFilter === "Available" && v.is_available) ||
        (availFilter === "Unavailable" && !v.is_available);
      const term = search.toLowerCase();
      const matchSearch =
        !term ||
        `${v.first_name} ${v.last_name}`.toLowerCase().includes(term) ||
        v.specialty.toLowerCase().includes(term) ||
        v.clinic.toLowerCase().includes(term);
      return matchClinic && matchAvail && matchSearch;
    });
  }, [search, clinicFilter, availFilter]);

  const columnDefs = useMemo(() => [
    {
      headerName: "Veterinarian",
      flex: 1.8,
      minWidth: 200,
      sortable: false,
      cellRenderer: AvatarNameCell,
    },
    { field: "specialty",        headerName: "Specialty",    flex: 1.2, minWidth: 140, cellClass: "text-teal-700 font-medium" },
    { field: "clinic",           headerName: "Clinic",       flex: 1.5, minWidth: 170, cellClass: "text-slate-700" },
    { field: "years_experience", headerName: "Experience",   flex: 0.8, minWidth: 100, valueFormatter: (p) => `${p.value} yrs`, cellClass: "text-slate-700" },
    { field: "phone",            headerName: "Phone",        flex: 1,   minWidth: 140, cellClass: "text-slate-600" },
    { field: "rating",           headerName: "Rating",       flex: 0.7, minWidth: 90,  cellRenderer: RatingCell },
    { field: "is_available",     headerName: "Availability", flex: 0.9, minWidth: 110, cellRenderer: AvailabilityBadge },
  ], []);

  const defaultColDef = useMemo(() => ({ sortable: true, resizable: true }), []);

  const stats = useMemo(() => ({
    total:       ALL_VETS.length,
    available:   ALL_VETS.filter(v => v.is_available).length,
    unavailable: ALL_VETS.filter(v => !v.is_available).length,
    clinics:     new Set(ALL_VETS.map(v => v.clinic)).size,
    avgRating:   (ALL_VETS.reduce((s, v) => s + v.rating, 0) / ALL_VETS.length).toFixed(1),
  }), []);

  return (
    <DashboardLayout>
      <div className="w-full space-y-6">

        {/* Header */}
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight flex items-center gap-3">
            <div className="p-2 rounded-xl bg-teal-100 text-teal-700">
              <Stethoscope size={24} strokeWidth={2} />
            </div>
            Veterinarians
          </h1>
          <p className="text-slate-500 text-sm mt-1">All veterinarians across every clinic in the network.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { label: "Total",       value: stats.total,       color: "bg-slate-100 text-slate-700"     },
            { label: "Available",   value: stats.available,   color: "bg-emerald-100 text-emerald-700" },
            { label: "Unavailable", value: stats.unavailable, color: "bg-red-100 text-red-700"         },
            { label: "Clinics",     value: stats.clinics,     color: "bg-teal-100 text-teal-700"       },
            { label: "Avg Rating",  value: stats.avgRating,   color: "bg-amber-100 text-amber-700"     },
          ].map((s) => (
            <div key={s.label} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex flex-col gap-1">
              <p className="text-xs text-slate-500 font-medium">{s.label}</p>
              <p className="text-2xl font-bold text-slate-900">{s.value}</p>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full self-start ${s.color}`}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Toolbar */}
        <div className="flex flex-col gap-3">
          {/* Row 1 — Search + view toggle */}
          <div className="flex items-center gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" strokeWidth={2} />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search name, specialty, clinic..."
                className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
            <div className="flex items-center gap-2 ml-auto shrink-0">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 rounded-xl border transition-colors ${viewMode === "grid" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                <Grid3X3 size={18} strokeWidth={2} />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 rounded-xl border transition-colors ${viewMode === "list" ? "bg-teal-600 text-white border-teal-600" : "bg-white text-slate-600 border-slate-200 hover:bg-slate-50"}`}
              >
                <List size={18} strokeWidth={2} />
              </button>
            </div>
          </div>

          {/* Row 2 — Clinic + availability filters */}
          <div className="flex flex-wrap items-center gap-2">
            <Filter size={14} className="text-slate-400 shrink-0" strokeWidth={2} />
            {/* Clinic pills */}
            {CLINICS.map((c) => (
              <button
                key={c}
                onClick={() => setClinicFilter(c)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  clinicFilter === c ? "bg-teal-600 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {c}
              </button>
            ))}
            <span className="w-px h-4 bg-slate-200 mx-1 shrink-0" />
            {/* Availability pills */}
            {AVAILABILITY.map((a) => (
              <button
                key={a}
                onClick={() => setAvailFilter(a)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  availFilter === a ? "bg-slate-700 text-white" : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {a}
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        {filtered.length === 0 ? (
          <div className="text-center py-16 rounded-2xl border border-slate-100 bg-white">
            <Stethoscope size={48} className="mx-auto text-slate-300 mb-3" strokeWidth={2} />
            <p className="text-slate-500 font-medium">No veterinarians found</p>
            <p className="text-slate-400 text-sm">Try adjusting your search or filters</p>
          </div>
        ) : viewMode === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((vet) => <VetCard key={vet.id} vet={vet} />)}
          </div>
        ) : (
          <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
            <AgGridReact
              theme={clinicTheme}
              rowData={filtered}
              columnDefs={columnDefs}
              defaultColDef={defaultColDef}
              rowHeight={52}
              headerHeight={46}
              suppressRowClickSelection
              domLayout="autoHeight"
              pagination
              paginationPageSize={10}
              paginationPageSizeSelector={[10, 20, 50]}
            />
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
