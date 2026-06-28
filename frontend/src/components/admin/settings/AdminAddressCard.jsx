import { useState } from "react";
import { Pencil, X, Check, Phone, Globe, MapPin, Briefcase } from "lucide-react";

const inputCls = "w-full px-4 py-2.5 rounded-xl border border-slate-200 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-teal-500 bg-white";
const labelCls = "block text-xs font-semibold text-slate-600 mb-1.5";

function Field({ label, value, icon: Icon }) {
  return (
    <div>
      <p className="text-xs text-slate-400 font-medium mb-1 flex items-center gap-1.5">
        {Icon && <Icon size={11} strokeWidth={2} className="text-slate-300" />}
        {label}
      </p>
      <p className="text-sm font-semibold text-slate-900">{value || <span className="text-slate-300 font-normal">—</span>}</p>
    </div>
  );
}

export default function AdminAddressCard({ admin, onSave }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [form, setForm] = useState({
    phone:    admin.phone    ?? "",
    phone2:   admin.phone2   ?? "",
    city:     admin.city     ?? "",
    country:  admin.country  ?? "",
    website:  admin.website  ?? "",
    position: admin.position ?? "",
  });

  const openModal = () => {
    setForm({
      phone:    admin.phone    ?? "",
      phone2:   admin.phone2   ?? "",
      city:     admin.city     ?? "",
      country:  admin.country  ?? "",
      website:  admin.website  ?? "",
      position: admin.position ?? "",
    });
    setIsSuccess(false);
    setIsOpen(true);
  };

  const closeModal = () => {
    setIsOpen(false);
    setIsSuccess(false);
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise((r) => setTimeout(r, 800));
    setIsSaving(false);
    setIsSuccess(true);
    onSave?.({ ...admin, ...form });
    setTimeout(() => {
      closeModal();
    }, 1500);
  };

  return (
    <>
      <div className="p-5 lg:p-6 bg-white rounded-2xl border border-slate-100 shadow-sm">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h4 className="text-base font-bold text-slate-900 mb-5">Contact & Address</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-5">
              <Field label="Country"    value={admin.country}  icon={MapPin}    />
              <Field label="City"       value={admin.city}     icon={MapPin}    />
              <Field label="Phone 1"    value={admin.phone}    icon={Phone}     />
              <Field label="Phone 2"    value={admin.phone2}   icon={Phone}     />
              <Field label="Website"    value={admin.website}  icon={Globe}     />
              <Field label="Position"   value={admin.position} icon={Briefcase} />
            </div>
          </div>

          <button
            onClick={openModal}
            className="shrink-0 flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-200 bg-white text-sm font-medium text-slate-700 hover:bg-slate-50 hover:border-slate-300 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
          >
            <Pencil size={15} strokeWidth={2} />
            Edit
          </button>
        </div>
      </div>

      {/* Edit Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 sticky top-0 bg-white rounded-t-2xl z-10">
              <div>
                <h4 className="text-lg font-bold text-slate-900">Edit Contact & Address</h4>
                <p className="text-xs text-slate-500 mt-0.5">Update your contact and location details</p>
              </div>
              <button onClick={closeModal} className="p-2 rounded-xl hover:bg-slate-100 transition-colors">
                <X size={18} strokeWidth={2} className="text-slate-500" />
              </button>
            </div>

            <div className="p-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelCls}>Country</label>
                <input className={inputCls} value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} placeholder="e.g. Cameroon" />
              </div>
              <div>
                <label className={labelCls}>City</label>
                <input className={inputCls} value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="e.g. Douala" />
              </div>
              <div>
                <label className={labelCls}>Phone 1</label>
                <input type="tel" className={inputCls} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+237 6XX XXX XXX" />
              </div>
              <div>
                <label className={labelCls}>Phone 2</label>
                <input type="tel" className={inputCls} value={form.phone2} onChange={(e) => setForm({ ...form, phone2: e.target.value })} placeholder="+237 6XX XXX XXX" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Website</label>
                <input type="url" className={inputCls} value={form.website} onChange={(e) => setForm({ ...form, website: e.target.value })} placeholder="https://vetcare.cm" />
              </div>
              <div className="sm:col-span-2">
                <label className={labelCls}>Position / Title</label>
                <input className={inputCls} value={form.position} onChange={(e) => setForm({ ...form, position: e.target.value })} placeholder="e.g. System Administrator" />
              </div>
            </div>

            {isSuccess && (
              <p className="px-6 pb-2 flex items-center gap-2 text-sm font-medium text-emerald-600">
                <Check size={15} strokeWidth={2} /> Changes saved successfully!
              </p>
            )}

            <div className="flex justify-end gap-3 px-6 pb-6">
              <button onClick={closeModal} className="px-4 py-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-600 hover:bg-slate-50 transition-colors">
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isSaving}
                className="px-5 py-2 rounded-xl bg-teal-600 text-white text-sm font-semibold hover:bg-teal-700 disabled:opacity-60 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-teal-500"
              >
                {isSaving ? "Saving…" : "Save Changes"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
